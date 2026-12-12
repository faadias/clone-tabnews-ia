import { spawn } from "node:child_process";

const PORTA = 3100;
const URL_BASE = `http://localhost:${PORTA}`;

async function esperarServidor(servidor, limiteEmMs = 30000) {
  const fim = Date.now() + limiteEmMs;
  while (Date.now() < fim) {
    if (servidor.exitCode !== null) {
      throw new Error("O servidor do Next encerrou antes de ficar pronto.");
    }
    try {
      await fetch(URL_BASE);
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 200));
    }
  }
  throw new Error(`O servidor do Next não respondeu em ${limiteEmMs} ms.`);
}

export default async function setup({ provide }) {
  // O `next start` roda em modo produção e não lê o .env.development,
  // então as credenciais do banco local são carregadas aqui e repassadas ao servidor.
  process.loadEnvFile(".env.development");

  // Usa o build gerado por `next build` (o script `npm test` roda o build antes).
  const servidor = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "--port", String(PORTA)],
    // Grupo de processos próprio, para encerrar o servidor e eventuais filhos de uma vez.
    { detached: true, stdio: "ignore", env: process.env },
  );

  const encerrar = async () => {
    if (servidor.exitCode !== null) return;
    const encerrou = new Promise((resolver) => servidor.once("exit", resolver));
    process.kill(-servidor.pid, "SIGTERM");
    await encerrou;
  };

  try {
    await esperarServidor(servidor);
  } catch (erro) {
    await encerrar();
    throw erro;
  }

  provide("urlBase", URL_BASE);
  return encerrar;
}
