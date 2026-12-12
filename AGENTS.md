# AGENTS.md

Contexto base para agentes de IA que trabalham neste repositório.

## Sobre o projeto

- **clone-tabnews-ia**: clone do [TabNews](https://www.tabnews.com.br) desenvolvido durante o curso de IA do [curso.dev](https://curso.dev).
- O projeto está no início e vai evoluir bastante. Antes de mudar algo, leia o código atual em vez de presumir a estrutura.
- Repositório: https://github.com/faadias/clone-tabnews-ia (branch principal: `main`).

## Stack

- **Next.js** com **App Router** (pasta `app/`).
- **React**.
- **JavaScript** (sem TypeScript, a menos que seja adotado explicitamente).
- Gerenciador de pacotes: **npm** (use `package-lock.json`; não misture com yarn/pnpm).

## Comandos

- `npm install`: instala as dependências.
- `npm run dev`: servidor de desenvolvimento (http://localhost:3000).
- `npm run build`: build de produção.
- `npm run start`: roda o build de produção.
- `npm run lint`: verifica o código com o ESLint.
- `npm run format`: formata os arquivos com o Prettier.
- `npm run format:check`: verifica a formatação sem alterar arquivos.
- `npm test`: sobe o banco local (`docker compose up -d --wait`), faz o build, roda os testes do Vitest contra o `next start` e desliga o servidor no fim.
- `docker compose up -d` / `docker compose stop`: sobe ou para o banco local (Postgres, credenciais em `.env.development`).

## Convenções

- Idioma: português do Brasil (pt-BR) para textos da interface, comentários, mensagens de commit e documentação.
- Sempre se comunique com o usuário em português do Brasil (pt-BR).
- Siga as convenções atuais e oficiais do Next.js (App Router, Server Components por padrão, `"use client"` apenas quando houver interatividade ou APIs do navegador).
- Prefira a solução mais simples, com o mínimo de código e de dependências necessário.
- Antes de concluir uma tarefa que altere arquivos, rode `npm run format` e `npm run lint` uma vez. Corrija os erros do lint antes de considerar a tarefa concluída e, se algum não puder ser corrigido, informe. O hook de pre-commit (abaixo) é só uma rede de segurança: ele roda apenas no commit e nos arquivos em stage.
- Toda rota (páginas e rotas de API) precisa de um teste E2E em `tests/`, que acessa o servidor e o banco de dados de verdade, sem mocks. Rode `npm test` antes de concluir a tarefa.
- Não faça commit nem push sem pedido explícito.
- Há um hook de pre-commit (Husky + lint-staged, em `.husky/pre-commit` e `.lintstagedrc.json`) que roda o ESLint e o Prettier nos arquivos em stage. Não o pule com `--no-verify`.
- Depois de uma análise de performance com o Chrome DevTools via MCP, sempre pare as instâncias do Next (`npm run dev`/`npm run start`) que você iniciou para a análise. Verifique se elas realmente pararam e, em caso negativo, informe.

## Ambiente

- O desenvolvimento acontece em um GitHub Codespace. Portas expostas ficam acessíveis em `https://<nome-do-codespace>-<porta>.app.github.dev`.
