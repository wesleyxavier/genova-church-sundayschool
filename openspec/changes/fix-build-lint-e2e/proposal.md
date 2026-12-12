# Proposal: corrigir build, lint e E2E da EBD

## Why
Depois da entrega das 4 visões, `develop` ficou quebrada:
- `npm run build` falhava no type check: `src/wc/routes.tsx` sem as rotas `/aluno` e `/responsavel`.
- `npm run lint` tinha 5 erros (`set-state-in-effect` e `no-explicit-any`).
- 2 testes E2E falhavam: o menu passou de 4 para 6 itens, e o nome de um aluno aparece 2 vezes na tela da sala.

## What Changes
- Registrar as telas de Aluno e Responsável no Web Component.
- Ler o estado no inicializador do `useState`, com `useHydrated`, no lugar de `useEffect`.
- Tipar o mock de membros.
- Atualizar os 2 testes E2E.

## Capabilities
### New Capabilities
- `quality-gates`: build, lint e testes passam antes de integrar em `develop`.

## Out of scope
- Telas de Chamadas, Escala e Relatórios no Web Component.
- Autenticação, Supabase e importação de CSV.
- 7 avisos de lint.
