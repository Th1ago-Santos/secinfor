CREATE OR REPLACE FUNCTION public.batch_update_priority_order(ids uuid[], orders integer[])
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
BEGIN
  IF auth.uid() IS NULL OR NOT (public.has_role(auth.uid(),'admin'::app_role) OR public.has_role(auth.uid(),'operador'::app_role)) THEN
    RAISE EXCEPTION 'Acesso negado' USING ERRCODE = '42501';
  END IF;
  IF ids IS NULL OR orders IS NULL OR array_length(ids,1) IS DISTINCT FROM array_length(orders,1) THEN
    RAISE EXCEPTION 'Parâmetros inválidos';
  END IF;
  FOR i IN 1..array_length(ids, 1) LOOP
    UPDATE public.computer_priorities SET ordem = orders[i] WHERE id = ids[i];
  END LOOP;
END;
$function$;
REVOKE EXECUTE ON FUNCTION public.batch_update_priority_order(uuid[], integer[]) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.batch_update_priority_order(uuid[], integer[]) TO authenticated, service_role;