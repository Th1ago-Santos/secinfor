import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import QuickLookup from "@/pages/QuickLookup";

const mocks = vi.hoisted(() => ({
  rpc: vi.fn(),
  from: vi.fn(),
  invoke: vi.fn(),
  auth: { session: null as null | { user: { id: string } }, loading: false },
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    rpc: mocks.rpc,
    from: mocks.from,
    functions: { invoke: mocks.invoke },
  },
}));

vi.mock("@/hooks/useAuth", () => ({ useAuth: () => mocks.auth }));

function renderLookup(patrimonio = "TESTE-NB-001") {
  return render(
    <MemoryRouter initialEntries={[`/consulta/${patrimonio}`]}>
      <Routes>
        <Route path="/consulta/:patrimonio" element={<QuickLookup />} />
      </Routes>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  mocks.rpc.mockReset();
  mocks.from.mockReset();
  mocks.invoke.mockReset();
  mocks.auth.session = null;
  mocks.auth.loading = false;
  mocks.invoke.mockResolvedValue({ data: { url: null } });
});

afterEach(cleanup);

describe("QuickLookup", () => {
  it("mostra somente os dados públicos e remove Histórico da consulta anônima", async () => {
    mocks.rpc.mockResolvedValue({
      data: {
        tipo: "notebook",
        patrimonio: "TESTE-NB-001",
        modelo: "Notebook Fictício",
        status: "Em uso",
      },
      error: null,
    });
    mocks.invoke.mockResolvedValue({ data: { url: "https://example.test/foto-ficticia.jpg" } });

    renderLookup();

    expect(await screen.findByText("Notebook Fictício")).toBeInTheDocument();
    expect(screen.getByText("TESTE-NB-001")).toBeInTheDocument();
    expect(screen.getByText("Em uso")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Histórico/i })).not.toBeInTheDocument();
    expect(screen.queryByText("Seção")).not.toBeInTheDocument();
    expect(screen.queryByText("Militar")).not.toBeInTheDocument();
    expect(screen.queryByText("Cadastrado")).not.toBeInTheDocument();
    expect(screen.queryByText("Atualizado")).not.toBeInTheDocument();
    expect(mocks.from).not.toHaveBeenCalled();
    expect(mocks.rpc).toHaveBeenCalledWith("lookup_patrimonio", { p_patrimonio: "TESTE-NB-001" });
    expect(await screen.findByRole("img", { name: "Foto do notebook TESTE-NB-001" })).toHaveAttribute(
      "src",
      "https://example.test/foto-ficticia.jpg",
    );
    expect(mocks.invoke).toHaveBeenCalledWith("public-notebook-photo", {
      body: { patrimonio: "TESTE-NB-001" },
    });
  });

  it("mantém o fallback quando o notebook fictício não tem foto", async () => {
    mocks.rpc.mockResolvedValue({
      data: {
        tipo: "notebook",
        patrimonio: "TESTE-SEM-FOTO",
        modelo: "Notebook Sem Foto",
        status: "Em estoque",
      },
      error: null,
    });

    renderLookup("TESTE-SEM-FOTO");

    expect(await screen.findByText("Sem foto cadastrada")).toBeInTheDocument();
    expect(screen.queryByRole("img", { name: /Foto do notebook/i })).not.toBeInTheDocument();
  });

  it("preserva os detalhes e o Histórico na consulta autenticada", async () => {
    mocks.auth.session = { user: { id: "usuario-ficticio" } };
    const maybeSingle = vi.fn().mockResolvedValue({
      data: {
        id: "id-ficticio",
        patrimonio: "TESTE-AUTH-001",
        modelo: "Notebook Autenticado",
        secao: "Seção Fictícia",
        militar: "Responsável Fictício",
        status: "Em manutenção",
        created_at: "2026-01-02T12:00:00Z",
        updated_at: "2026-01-03T12:00:00Z",
      },
      error: null,
    });
    const eq = vi.fn().mockReturnValue({ maybeSingle });
    const select = vi.fn().mockReturnValue({ eq });
    mocks.from.mockReturnValue({ select });

    renderLookup("TESTE-AUTH-001");

    expect(await screen.findByText("Notebook Autenticado")).toBeInTheDocument();
    expect(screen.getByText("Seção Fictícia")).toBeInTheDocument();
    expect(screen.getByText("Responsável Fictício")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Histórico/i })).toBeInTheDocument();
    expect(mocks.from).toHaveBeenCalledWith("notebooks");
    expect(mocks.rpc).not.toHaveBeenCalled();
  });

  it("mantém a apresentação pública de materiais sem acionar a foto de notebooks", async () => {
    mocks.rpc.mockResolvedValue({
      data: {
        id: "material-ficticio",
        patrimonio: "TESTE-MAT-001",
        tipo: "material",
        nome: "Material Fictício",
        codigo_material: "COD-TESTE-001",
        numero_ficha: "FICHA-TESTE-001",
      },
      error: null,
    });

    renderLookup("TESTE-MAT-001");

    expect(await screen.findByText("Material Fictício")).toBeInTheDocument();
    expect(screen.getByText("COD-TESTE-001")).toBeInTheDocument();
    expect(screen.getByText("FICHA-TESTE-001")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Histórico/i })).not.toBeInTheDocument();
    expect(mocks.invoke).not.toHaveBeenCalled();
  });

  it("não habilita detalhes privados quando a leitura autenticada não autoriza o notebook", async () => {
    mocks.auth.session = { user: { id: "usuario-ficticio-sem-acesso" } };
    const maybeSingle = vi.fn().mockResolvedValue({ data: null, error: null });
    const eq = vi.fn().mockReturnValue({ maybeSingle });
    const select = vi.fn().mockReturnValue({ eq });
    mocks.from.mockReturnValue({ select });
    mocks.rpc.mockResolvedValue({
      data: {
        tipo: "notebook",
        patrimonio: "TESTE-NB-001",
        modelo: "Notebook Fictício",
        status: "Em uso",
      },
      error: null,
    });

    renderLookup();

    expect(await screen.findByText("Notebook Fictício")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Histórico/i })).not.toBeInTheDocument();
    expect(mocks.from).toHaveBeenCalledWith("notebooks");
    expect(mocks.rpc).toHaveBeenCalledWith("lookup_patrimonio", { p_patrimonio: "TESTE-NB-001" });
  });
});
