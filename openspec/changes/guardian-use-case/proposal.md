# Proposal: Visão Responsável Legal

## Objetivo
Implementar a visão **Responsável Legal** (visão infantil com supervisão) no app `genova-church-sundayschool`, permitindo que o responsável acompanhe o check-in e check-out da criança vinculada no domingo, visualize os materiais da turma, acesse o link das aulas ao vivo/anteriores (YouTube) e consulte a frequência da criança.

## Escopo
1. **Domínio (`app/lib/sundayschool-domain.ts`)**:
   - Registro/acompanhamento de check-in e check-out infantil vinculado à criança.
   - Consulta de visão completa do responsável legal: dados da criança vinculada, turma, status de check-in/check-out do domingo, materiais da turma, link YouTube (ao vivo/anteriores) e histórico/resumo de frequência.
2. **Testes Unitários (`tests/unit/sundayschool-domain.test.ts`)**:
   - Cobertura TDD para check-in, check-out e consulta da visão do responsável legal.
3. **UI (`app/(main)/responsavel/page.tsx` e `app/lib/navigation.tsx`)**:
   - Página dedicada `/responsavel` exibindo a criança vinculada, status de check-in/check-out, materiais da turma, link YouTube e frequência.
   - Item de navegação na sidebar/menu.
4. **Testes E2E (`tests/e2e/guardianUseCase.spec.ts`)**:
   - Validação do caminho feliz completo na interface web.
