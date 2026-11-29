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
