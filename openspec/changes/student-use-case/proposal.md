# Proposal: Student Use Case (Visão Aluno)

## Context
Implementar o fluxo completo da **Visão Aluno** no app `genova-church-sundayschool`, permitindo que o aluno matriculado visualize sua turma no ano, acesse os materiais publicados para as aulas, acompanhe o link da aula ao vivo ou anterior no YouTube e consulte sua própria frequência.

## Scope
1. Funções de domínio em `app/lib/sundayschool-domain.ts` (via TDD):
   - Consulta da turma matriculada do aluno no ano.
   - Listagem de materiais publicados para a turma do aluno.
   - Obtenção do link da aula ao vivo ou anterior no YouTube para a turma.
   - Cálculo da própria frequência do aluno (presenças, faltas, total de aulas e percentual).
2. Interface na tela do Aluno (`app/(main)/aluno/page.tsx`) integrada à navegação.
3. Testes unitários em `tests/unit/sundayschool-domain.test.ts` e E2E em `tests/e2e/studentUseCase.spec.ts`.
