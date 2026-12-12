import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e os dados do banco", async () => {
    const antes = Date.now();
    const resposta = await fetch(`${urlBase}/api/v1/status`);
    const corpo = await resposta.json();

    expect(resposta.status).toBe(200);

    const atualizadoEm = new Date(corpo.updated_at);
    expect(corpo.updated_at).toBe(atualizadoEm.toISOString());
    expect(atualizadoEm.getTime()).toBeGreaterThanOrEqual(antes - 1000);
    expect(atualizadoEm.getTime()).toBeLessThanOrEqual(Date.now() + 1000);

    expect(corpo.dependencies.database).toEqual({
      version: "19.0",
      max_connections: 100,
      // Só a conexão que a própria rota abriu para consultar o banco.
      opened_connections: 1,
    });
  });
});
