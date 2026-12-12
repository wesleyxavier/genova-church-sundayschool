# Proposta: Caso de Uso Visão Administrador (`admin-use-case`)

## Objetivo
Implementar o fluxo completo da **Visão Administrador** do app `genova-church-sundayschool` (EBD), cobrindo:
- Criação de turmas do ano e cópia de turmas a partir do ano anterior.
- Montagem de cronograma e escala de professores sem conflito de horário no mesmo momento do domingo.
- Publicação da escala para visibilidade dos professores e alunos.
- Acompanhamento de relatórios de presença e exceções (faltas justificadas, trocas e ocorrências).

## Plano Macro (E2E — Playwright)
- Arquivo alvo: `tests/e2e/adminUseCase.spec.ts`
- Caminho feliz completo na Visão Administrador:
  1. Acessar `/turmas` (ou gestão de turmas/salas) e criar/copiar turmas do ano.
  2. Acessar `/escala`, montar o cronograma e alocar professores validando ausência de conflito no mesmo momento do domingo.
  3. Publicar a escala e confirmar estado publicado.
  4. Acessar `/chamadas` e `/relatorios` para conferir presença, exceções e indicadores consolidados.

## Plano Submacro (TDD — Vitest)
- Modelo de domínio puro em `app/lib/sundayschool-domain.ts` com cobertura unitária 100% em Vitest:
  1. Criação e cópia de turmas anuais (preservando estrutura e evitando duplicidade).
  2. Validação de conflito de escala no mesmo momento do domingo (impedir mesmo professor em duas turmas no mesmo horário/domingo).
  3. Publicação de escala (transição de rascunho para publicada e bloqueio de inconsistências).
  4. Cálculo de relatórios de presença e exceções (totais, percentuais e agrupamento por turma/período).
