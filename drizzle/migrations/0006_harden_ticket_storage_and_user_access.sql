-- New users must never receive administrative privileges implicitly.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, display_name, role)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'display_name', NEW.email), 'visualizador');
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.handle_new_user_role()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'visualizador')
  ON CONFLICT (user_id, role) DO NOTHING;
  RETURN NEW;
END;
$$;

-- Only the privileged backend can execute this atomic profile/role update.
CREATE OR REPLACE FUNCTION public.admin_set_user_access(
  p_target_user_id uuid,
  p_role public.app_role,
  p_section_id uuid,
  p_section_name text
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF p_target_user_id IS NULL OR p_role IS NULL THEN
    RAISE EXCEPTION 'Usuário e perfil são obrigatórios';
  END IF;
  IF p_role = 'chefe_secao'::public.app_role
     AND (p_section_id IS NULL OR p_section_name IS NULL OR btrim(p_section_name) = '') THEN
    RAISE EXCEPTION 'Chefe de Seção precisa ter uma seção vinculada';
  END IF;
  IF p_section_id IS NOT NULL AND NOT EXISTS (
    SELECT 1 FROM public.sections s WHERE s.id = p_section_id
  ) THEN
    RAISE EXCEPTION 'Seção inválida';
  END IF;

  UPDATE public.profiles
     SET role = p_role::text,
         section_id = p_section_id,
         section_name = p_section_name
   WHERE user_id = p_target_user_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Perfil de usuário não encontrado';
  END IF;

  DELETE FROM public.user_roles WHERE user_id = p_target_user_id;
  INSERT INTO public.user_roles (user_id, role) VALUES (p_target_user_id, p_role);
END;
$$;
REVOKE ALL ON FUNCTION public.admin_set_user_access(uuid, public.app_role, uuid, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_set_user_access(uuid, public.app_role, uuid, text) TO service_role;

-- Central ticket authorization: staff, or the chief of the ticket's section only.
CREATE OR REPLACE FUNCTION public.can_access_ticket(_ticket_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT CASE
    WHEN auth.uid() IS NULL THEN false
    WHEN public.has_role(auth.uid(), 'admin'::app_role)
      OR public.has_role(auth.uid(), 'operador'::app_role) THEN true
    WHEN public.has_role(auth.uid(), 'chefe_secao'::app_role) THEN EXISTS (
      SELECT 1 FROM public.tickets t, public.profiles p
      WHERE t.id = _ticket_id
        AND t.deleted_at IS NULL
        AND p.user_id = auth.uid()
        AND (
          (t.client_section_id IS NOT NULL AND t.client_section_id = p.section_id)
          OR (p.section_name IS NOT NULL AND t.client_section_name = p.section_name)
        )
    )
    ELSE false
  END
$$;

DROP POLICY IF EXISTS "Authenticated can view tickets" ON public.tickets;
CREATE POLICY "Authenticated can view tickets"
ON public.tickets FOR SELECT TO authenticated
USING (deleted_at IS NULL AND public.can_access_ticket(id));

DROP POLICY IF EXISTS "Authenticated can insert history" ON public.ticket_history;
CREATE POLICY "Authenticated can insert history"
ON public.ticket_history FOR INSERT TO authenticated
WITH CHECK (
  (public.has_role(auth.uid(), 'admin'::app_role) OR public.has_role(auth.uid(), 'operador'::app_role))
  AND user_id = auth.uid()
  AND public.can_access_ticket(ticket_id)
);

-- Operational alerts are restricted to staff.
DROP POLICY IF EXISTS "Auth users can view alerts" ON public.alerts;
CREATE POLICY "Auth users can view alerts"
ON public.alerts FOR SELECT TO authenticated
USING (public.has_role(auth.uid(), 'admin'::app_role) OR public.has_role(auth.uid(), 'operador'::app_role));

-- Notebook records and private photos follow the same section scope.
DROP POLICY IF EXISTS "Authenticated users can view notebooks" ON public.notebooks;
CREATE POLICY "Authenticated users can view notebooks"
ON public.notebooks FOR SELECT TO authenticated
USING (
  public.has_role(auth.uid(), 'admin'::app_role)
  OR public.has_role(auth.uid(), 'operador'::app_role)
  OR (public.has_role(auth.uid(), 'chefe_secao'::app_role) AND secao = public.get_user_section(auth.uid()))
);

CREATE OR REPLACE FUNCTION public.can_access_material(_material_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT CASE
    WHEN auth.uid() IS NULL THEN false
    WHEN public.has_role(auth.uid(), 'admin'::app_role)
      OR public.has_role(auth.uid(), 'operador'::app_role) THEN true
    WHEN public.has_role(auth.uid(), 'chefe_secao'::app_role) THEN EXISTS (
      SELECT 1 FROM public.materials m
      WHERE m.id = _material_id
        AND (
          (m.section_id IS NOT NULL AND m.section_id = public.get_user_section_id(auth.uid()))
          OR (m.section_name IS NOT NULL AND m.section_name = public.get_user_section(auth.uid()))
        )
    )
    ELSE false
  END
$$;

-- Queue/status definitions are internal; public ticket RPCs already return only allowed labels.
DROP POLICY IF EXISTS "Anyone can view queues" ON public.ticket_queues;
DROP POLICY IF EXISTS "Authenticated can view ticket queues" ON public.ticket_queues;
CREATE POLICY "Authenticated can view ticket queues"
ON public.ticket_queues FOR SELECT TO authenticated
USING (
  public.has_role(auth.uid(), 'admin'::app_role)
  OR public.has_role(auth.uid(), 'operador'::app_role)
  OR public.has_role(auth.uid(), 'chefe_secao'::app_role)
);
REVOKE SELECT ON public.ticket_queues FROM anon;

DROP POLICY IF EXISTS "Anyone can view statuses" ON public.ticket_statuses;
DROP POLICY IF EXISTS "Authenticated can view ticket statuses" ON public.ticket_statuses;
CREATE POLICY "Authenticated can view ticket statuses"
ON public.ticket_statuses FOR SELECT TO authenticated
USING (
  public.has_role(auth.uid(), 'admin'::app_role)
  OR public.has_role(auth.uid(), 'operador'::app_role)
  OR public.has_role(auth.uid(), 'chefe_secao'::app_role)
);
REVOKE SELECT ON public.ticket_statuses FROM anon;

-- Signed URLs for ticket files require access to the ticket encoded in the path.
DROP POLICY IF EXISTS "Authenticated can view ticket attachments" ON storage.objects;
CREATE POLICY "Authenticated can view ticket attachments"
ON storage.objects FOR SELECT TO authenticated
USING (
  bucket_id = 'ticket-attachments'
  AND split_part(name, '/', 1) ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
  AND public.can_access_ticket(split_part(name, '/', 1)::uuid)
);

-- Signed URLs for notebook photos require access to the notebook encoded in the filename.
DROP POLICY IF EXISTS "Authenticated users can view notebook photos" ON storage.objects;
CREATE POLICY "Authenticated users can view notebook photos"
ON storage.objects FOR SELECT TO authenticated
USING (
  bucket_id = 'notebook-photos'
  AND (
    public.has_role(auth.uid(), 'admin'::app_role)
    OR public.has_role(auth.uid(), 'operador'::app_role)
    OR (
      public.has_role(auth.uid(), 'chefe_secao'::app_role)
      AND split_part(storage.filename(name), '.', 1) ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
      AND EXISTS (
        SELECT 1 FROM public.notebooks n
        WHERE n.id = split_part(storage.filename(name), '.', 1)::uuid
          AND n.secao = public.get_user_section(auth.uid())
      )
    )
  )
);