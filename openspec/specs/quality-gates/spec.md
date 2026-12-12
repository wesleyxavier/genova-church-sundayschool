# quality-gates Specification

## Purpose

Garantir que `develop` do app EBD compile e passe em lint e testes, e que o Web Component cubra as telas entregues.

## Requirements

### Requirement: Develop permanece íntegra
O app EBD SHALL compilar e passar em lint, testes unitários e E2E antes da integração em `develop`.

#### Scenario: Verificação antes do merge
- **WHEN** `build`, `build:wc`, `lint`, `test` e Playwright rodam na branch
- **THEN** todos terminam sem erros

### Requirement: Web Component cobre as visões de Aluno e Responsável
O `<genova-sundayschool-app>` SHALL renderizar as telas das rotas `/aluno` e `/responsavel`.

#### Scenario: Rota de aluno
- **WHEN** o atributo `route` é `/aluno`
- **THEN** o componente mostra a Visão do Aluno
