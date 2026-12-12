import { query } from "../../../../infra/database";

export async function GET() {
  const versao = await query("SHOW server_version;");
  const maximoDeConexoes = await query("SHOW max_connections;");
  const conexoesAbertas = await query({
    text: "SELECT count(*)::int AS total FROM pg_stat_activity WHERE datname = $1;",
    values: [process.env.POSTGRES_DB],
  });

  return Response.json({
    updated_at: new Date().toISOString(),
    dependencies: {
      database: {
        // Remove o sufixo da distribuição, como em "19.0 (Debian 19.0-2.pgdg13+1)".
        version: versao.rows[0].server_version.split(" ")[0],
        max_connections: Number(maximoDeConexoes.rows[0].max_connections),
        opened_connections: conexoesAbertas.rows[0].total,
      },
    },
  });
}
