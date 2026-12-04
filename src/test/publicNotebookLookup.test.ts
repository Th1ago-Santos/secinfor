import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const migration = readFileSync(
  new URL("../../drizzle/migrations/0008_minimize_public_notebook_lookup.sql", import.meta.url),
  "utf8",
);

function responseFields(section: string): string[] {
  return [...section.matchAll(/'([^']+)'\s*,/g)].map((match) => match[1]);
}

const notebookSection = migration.split("-- Public notebook lookup:")[1].split("-- Material response")[0];
const materialSection = migration.split("-- Material response")[1].split("RETURN result;")[0];

describe("consulta pública de patrimônio", () => {
  it("expõe somente tipo, patrimônio, modelo e status de notebooks", () => {
    expect(responseFields(notebookSection)).toEqual(["tipo", "patrimonio", "modelo", "status"]);
  });

  it("não inclui identificador, seção, responsável, caminho da foto ou datas de notebooks", () => {
    const fields = responseFields(notebookSection);
    for (const removedField of ["id", "secao", "militar", "foto_url", "created_at", "updated_at"]) {
      expect(fields).not.toContain(removedField);
    }
  });

  it("preserva integralmente o contrato público de materiais", () => {
    expect(responseFields(materialSection)).toEqual([
      "id",
      "patrimonio",
      "tipo",
      "nome",
      "codigo_material",
      "numero_ficha",
      "created_at",
      "updated_at",
    ]);
  });
});
