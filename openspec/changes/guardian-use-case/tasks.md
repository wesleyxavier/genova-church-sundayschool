# Tasks: Visão Responsável Legal

## 0. Branch
- [x] Criar worktree `worktrees/feature/guardian-use-case` a partir de `develop`.

## 1. Domínio & TDD
- [ ] Escrever testes unitários para check-in/check-out infantil e visão do responsável legal em `tests/unit/sundayschool-domain.test.ts`.
- [ ] Implementar funções e tipos em `app/lib/sundayschool-domain.ts`.
- [ ] Rodar `npm test` (Vitest) e garantir 100% passando.

## 2. Interface & Navegação
- [ ] Criar `app/(main)/responsavel/page.tsx` com acompanhamento de check-in/check-out, materiais da turma, link YouTube e frequência da criança vinculada.
- [ ] Adicionar `/responsavel` em `app/lib/navigation.tsx`.

## 3. Testes E2E & Integração
- [ ] Criar `tests/e2e/guardianUseCase.spec.ts`.
- [ ] Rodar `npx playwright test tests/e2e/guardianUseCase.spec.ts` e garantir 0 falhas.

## 4. Finalização
- [ ] Commit na worktree `worktrees/feature/guardian-use-case`.
- [ ] Merge `--no-ff` em `develop`.
- [ ] Remover worktree `worktrees/feature/guardian-use-case` e deletar branch `feature/guardian-use-case`.
