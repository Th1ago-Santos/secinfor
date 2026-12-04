CREATE OR REPLACE FUNCTION public.lookup_patrimonio(p_patrimonio text)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  result jsonb;
BEGIN
  -- Public notebook lookup: keep this list explicit and minimal.
  SELECT jsonb_build_object(
    'tipo', 'notebook',
    'patrimonio', n.patrimonio,
    'modelo', n.modelo,
    'status', n.status
  ) INTO result
  FROM public.notebooks n
  WHERE n.patrimonio = p_patrimonio
  LIMIT 1;

  IF result IS NOT NULL THEN
    RETURN result;
  END IF;

  -- Material response is intentionally unchanged in this migration.
  SELECT jsonb_build_object(
    'id', m.id,
    'patrimonio', m.patrimonio,
    'tipo', 'material',
    'nome', m.nome,
    'codigo_material', m.codigo_material,
    'numero_ficha', m.numero_ficha,
    'created_at', m.created_at,
    'updated_at', m.updated_at
  ) INTO result
  FROM public.materials m
  WHERE m.patrimonio = p_patrimonio
  LIMIT 1;

  RETURN result;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.lookup_patrimonio(text) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.lookup_patrimonio(text) TO anon, authenticated, service_role;

COMMENT ON FUNCTION public.lookup_patrimonio(text) IS 'Public patrimonio lookup. Notebooks expose only tipo, patrimonio, modelo and status; material response retained for separate review.';