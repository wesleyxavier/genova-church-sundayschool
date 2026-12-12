# Tasks: Student Use Case (Visão Aluno)

## 0. Branch
- [x] Criar worktree `worktrees/feature/student-use-case` a partir de `develop`.

## 1. Domínio (TDD)
- [ ] Escrever testes unitários em `tests/unit/sundayschool-domain.test.ts` para consulta de turma do aluno, materiais da turma, link do YouTube (ao vivo/anterior) e cálculo de frequência do aluno.
- [ ] Implementar as funções em `app/lib/sundayschool-domain.ts`.
- [ ] Rodar `npm test` e confirmar 100% passando.

## 2. UI (Visão Aluno)
- [ ] Implementar/adaptar `app/(main)/aluno/page.tsx` com exibição da turma matriculada, materiais publicados, link da aula ao vivo/anterior no YouTube e resumo da própria frequência.

## 3. Testes E2E e Verificação
- [ ] Criar `tests/e2e/studentUseCase.spec.ts` cobrindo o caminho feliz do aluno.
- [ ] Rodar `npx playwright test tests/e2e/studentUseCase.spec.ts` e `npm test` com 0 falhas.

## 4. Integração
- [ ] Commit na worktree, merge `--no-ff` em `develop`, remover worktree `worktrees/feature/student-use-case` e deletar branch `feature/student-use-case`.
