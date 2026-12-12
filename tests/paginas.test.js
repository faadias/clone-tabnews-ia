import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("páginas", () => {
  test("a home retorna 200 e mostra “Em construção”", async () => {
    const resposta = await fetch(`${urlBase}/`);

    expect(resposta.status).toBe(200);
    expect(await resposta.text()).toContain("Em construção");
  });

  test("um endereço que não existe retorna 404", async () => {
    const resposta = await fetch(`${urlBase}/pagina-que-nao-existe`);

    expect(resposta.status).toBe(404);
  });
});
