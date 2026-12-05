-- Run ONLY in an empty, isolated local PostgreSQL database.
-- These fixtures contain no real assets or users.
\set ON_ERROR_STOP on
CREATE ROLE anon;
CREATE ROLE authenticated;
CREATE ROLE service_role;
CREATE TABLE public.notebooks (
  id uuid, patrimonio text, modelo text, status text, secao text,
  militar text, foto_url text, created_at timestamptz, updated_at timestamptz
);
CREATE TABLE public.materials (
  id uuid, patrimonio text, nome text, codigo_material text,
  numero_ficha text, created_at timestamptz, updated_at timestamptz
);
INSERT INTO public.notebooks VALUES (
  '00000000-0000-4000-8000-000000000001', 'TESTE-NB-001', 'Notebook Fictício',
  'Em uso', 'Seção Fictícia', 'Responsável Fictício', 'fixture/photo.png',
  '2026-01-02 12:00:00+00', '2026-01-03 12:00:00+00'
);
INSERT INTO public.materials VALUES (
  '00000000-0000-4000-8000-000000000002', 'TESTE-MAT-001', 'Material Fictício',
  'COD-TESTE-001', 'FICHA-TESTE-001', '2026-01-02 12:00:00+00', '2026-01-03 12:00:00+00'
);
\ir ../../drizzle/migrations/0008_minimize_public_notebook_lookup.sql
SET ROLE anon;
DO $$
DECLARE actual jsonb;
BEGIN
  actual := public.lookup_patrimonio('TESTE-NB-001');
  IF actual IS DISTINCT FROM '{"tipo":"notebook","patrimonio":"TESTE-NB-001","modelo":"Notebook Fictício","status":"Em uso"}'::jsonb THEN
    RAISE EXCEPTION 'Anonymous notebook response contains unexpected fields: %', actual;
  END IF;
  actual := public.lookup_patrimonio('TESTE-MAT-001');
  IF actual IS DISTINCT FROM '{"id":"00000000-0000-4000-8000-000000000002","tipo":"material","patrimonio":"TESTE-MAT-001","nome":"Material Fictício","codigo_material":"COD-TESTE-001","numero_ficha":"FICHA-TESTE-001","created_at":"2026-01-02T12:00:00+00:00","updated_at":"2026-01-03T12:00:00+00:00"}'::jsonb THEN
    RAISE EXCEPTION 'Material response changed: %', actual;
  END IF;
  IF public.lookup_patrimonio('TESTE-INEXISTENTE') IS NOT NULL THEN
    RAISE EXCEPTION 'Missing asset must return null';
  END IF;
END;
$$;
RESET ROLE;
SET ROLE authenticated;
DO $$
BEGIN
  IF public.lookup_patrimonio('TESTE-NB-001') IS DISTINCT FROM '{"tipo":"notebook","patrimonio":"TESTE-NB-001","modelo":"Notebook Fictício","status":"Em uso"}'::jsonb THEN
    RAISE EXCEPTION 'Authenticated public RPC must use the same four-field response';
  END IF;
END;
$$;
RESET ROLE;
DO $$
BEGIN
  IF (SELECT count(*) FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
      WHERE n.nspname = 'public' AND p.proname = 'lookup_patrimonio') <> 1 THEN
    RAISE EXCEPTION 'Unexpected legacy overload';
  END IF;
END;
$$;
\echo 'PASS: anonymous/authenticated notebook fields, unchanged materials, unknown asset and legacy signature'