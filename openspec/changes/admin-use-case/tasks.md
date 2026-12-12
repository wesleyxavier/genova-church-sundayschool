# Tasks: admin-use-case

## 0. Branch
- [x] Criar worktree em `worktrees/feature/admin-use-case` a partir de `develop` (`feature/admin-use-case`).

## 1. Setup TDD (Vitest) e Modelo de Domínio
- [ ] Instalar Vitest e configurar script de teste unitário no `package.json`.
- [ ] Criar tipos e store/regras puras em `app/lib/sundayschool-domain.ts`.
- [ ] Criar testes unitários para criação e cópia de turmas anuais.
- [ ] Criar testes unitários para validação de conflito de escala no mesmo momento do domingo.
- [ ] Criar testes unitários para publicação de escala.
- [ ] Criar testes unitários para cálculo de relatórios de presença e exceções.

## 2. Telas e Fluxo Administrador
- [ ] Integrar ações de turmas/salas ao domínio (criar turmas do ano / copiar do ano anterior).
- [ ] Implementar `/escala` integrada ao domínio (cronograma, validação de conflito e publicação).
- [ ] Implementar `/chamadas` integrada ao domínio (registro e consulta de presença e exceções).
- [ ] Implementar `/relatorios` integrada ao domínio (relatórios de presença e exceções).

## 3. Testes Unitários 100%
- [ ] Executar Vitest e garantir 100% de aprovação nos testes unitários.

## 4. Plano e Execução E2E Playwright
- [ ] Criar `tests/e2e/adminUseCase.spec.ts` cobrindo o caminho feliz completo da Visão Administrador.
- [ ] Executar `npx playwright test` e corrigir qualquer falha encontrada.

## 5. Finalização Local
- [ ] Atualizar `README.md` se necessário.
- [ ] Realizar commit local na branch `feature/admin-use-case`.
