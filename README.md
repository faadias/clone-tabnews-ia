# clone-tabnews-ia

Clone do TabNews para o curso de IA do curso.dev

## Resumo de configurações das aulas

Legenda: 💬 pedido feito ao Claude Code em conversa; ⚙️ ação manual.

### Ambiente (fora do repositório)

1. ⚙️ Criar o repositório no GitHub e abrir um Codespace nele.
2. ⚙️ Instalar e fazer login no Claude Code (extensão do VS Code).
3. 💬 _"Instale o Google Chrome e adicione o MCP do Chrome DevTools no escopo do usuário, configurado para esse ambiente, seguindo a documentação da versão instalada."_ Resultado: modo headless, isolado, `/usr/bin/google-chrome`, viewport 1280x720.
4. ⚙️ Rodar `/mcp` para confirmar que o servidor está conectado.
5. 💬 _"Instale a skill find-skills no escopo do usuário."_

### Projeto

6. 💬 _"Crie um site Next.js 16.2.12 com App Router, o mais simples possível."_
7. 💬 _"Crie um AGENTS.md com o contexto do projeto e um CLAUDE.md que o importe."_
8. 💬 _"Substitua a página inicial por uma página 'Em construção' com confete."_
9. 💬 _"Instale no projeto a skill vercel-react-best-practices (vercel-labs/agent-skills)."_
10. 💬 _"Meça a performance da página inicial como um visitante a veria, aplique melhorias e compare."_
11. 💬 _"Configure o ESLint seguindo a documentação oficial do Next.js para a versão instalada"_ e depois _"corrija o erro do lint"_.
12. 💬 _"Configure o Prettier seguindo a documentação da versão instalada e formate os arquivos."_
13. 💬 _"Configure um hook de pre-commit com Husky e lint-staged rodando ESLint e Prettier, seguindo a documentação da versão instalada."_

### GitHub Actions

14. 💬 _"Crie um workflow do GitHub Actions que rode as verificações do ESLint e Prettier nos pull requests. Use as versões mais recentes das actions."_ Resultado: `.github/workflows/linting.yaml`, com os jobs `ESLint` (`npm run lint`) e `Prettier` (`npm run format:check`), usando `actions/checkout@v7`, `actions/setup-node@v7` e Node 24.
15. 💬 _"Abra um pull request com um erro do ESLint e outro do Prettier."_ Os dois jobs falharam como esperado. Esse passo também é necessário para que o GitHub conheça os checks `ESLint` e `Prettier` antes de exigi-los no ruleset.
16. 💬 _"Remova o commit com os erros, mas não faça o merge ainda."_ Com o commit removido, os dois jobs passaram.
17. ⚙️ Criar um ruleset que impeça o merge na `main` quando os checks falharem. No GitHub, em **Settings > Rules > Rulesets > New ruleset > New branch ruleset**:
    - **Ruleset name**: `main`.
    - **Enforcement status**: `Active`.
    - **Bypass list**: vazia (ninguém pode ignorar as regras).
    - **Target branches**: **Add target > Include default branch**.
    - **Rules**:
      - **Restrict deletions**: marcado.
      - **Block force pushes**: marcado.
      - **Require a pull request before merging**: marcado, com **Required approvals** em `0` e os métodos de merge `Merge`, `Squash` e `Rebase` permitidos.
      - **Require status checks to pass**: marcado. Em **Add checks**, adicionar `ESLint` e `Prettier`, ambos com a origem **GitHub Actions**.
    - Clicar em **Create**.

    Como alternativa, dá para importar o ruleset exportado em **Settings > Rules > Rulesets > New ruleset > Import a ruleset**, a partir do arquivo `github-rulesets/main.json`.

### Testes

18. 💬 _"Configure o Vitest com um comando que faça o build e verifique que a home retorna 200 e mostra 'Em construção' e que um endereço que não existe retorna 404. No fim, o comando deve desligar o servidor."_ Resultado: o script `npm test` (`next build && vitest run`). O `vitest.config.mjs` aponta para o `tests/servidor.js`, que sobe o `next start` na porta 3100 antes dos testes e o desliga no fim. Os testes ficam em `tests/paginas.test.js`.
19. 💬 _"Coloque o npm test no CI, depois abra um pull request com a home quebrada de propósito e acompanhe os checks."_ Resultado: `.github/workflows/tests.yaml`, com o job `Vitest` (`npm test`), usando as mesmas actions e versão do Node do workflow de linting. Com a home quebrada, o job `Vitest` falhou como esperado.
20. 💬 _"Remova o commit da home quebrada e acompanhe os checks."_ Com o commit removido, todos os checks passaram.
21. ⚙️ Exigir o check `Vitest` no ruleset da `main`. No GitHub, em **Settings > Rules > Rulesets > main > Require status checks to pass > Add checks**, adicionar `Vitest` com a origem **GitHub Actions** e clicar em **Save changes**. Depois, exportar o ruleset de novo para atualizar o `github-rulesets/main.json`.

### Banco de dados

22. 💬 _"Instale o Postgres 19.0 para o banco local, rodando no Docker, com as credenciais num .env.development."_ Resultado: `compose.yaml`, com o serviço `database` (imagem `postgres:19.0`, porta 5432), e `.env.development`, com as variáveis `POSTGRES_*`. O banco sobe com `docker compose up -d`.
23. 💬 _"Crie a rota /api/v1/status, que deve retornar a data e a hora atual, e também a versão, máximo de conexões e número de conexões abertas do banco de dados. Toda rota precisa de um teste E2E que acessa o servidor e o banco de verdade. Registre essa regra no AGENTS.md."_ Resultado: `app/api/v1/status/route.js`, que usa o `infra/database.js` (pacote `pg`), e o teste `tests/api/v1/status.test.js`. O `npm test` passou a subir o banco antes (`docker compose up -d --wait`, com um healthcheck no `compose.yaml`), e o `tests/servidor.js` passou a carregar o `.env.development`, que o `next start` não lê.
24. 💬 _"Adicione o plugin do Vitest ao ESLint."_ Resultado: `@vitest/eslint-plugin`, com as regras recomendadas nos arquivos de `tests/`.
25. 💬 _"Abra um pull request com a rota retornando a versão errada do banco de propósito, e com um teste novo sem expect, e acompanhe os checks."_ O hook de pre-commit barrou o teste sem `expect`, e o commit dele foi feito com `--no-verify`, com autorização explícita. O job `Vitest` falhou pela versão errada e o job `ESLint` falhou pelo teste sem `expect`, como esperado.
26. 💬 _"Remova os dois commits quebrados e acompanhe os checks."_ Com os commits removidos, todos os checks passaram.
