# Spec Delta

## Purpose

Permitir que o Web Component `<genova-sundayschool-app>` navegue entre todas as telas da EBD usando roteamento client-side compatível com um `base-path` configurável pelo Shell host.

## ADDED Requirements

### Requirement: Roteamento client-side com base-path
O Web Component SHALL resolver e navegar entre todas as rotas da EBD (`/`, `/rooms/[id]`, `/members`, `/members/new`, `/members/[id]`, `/chamadas`, `/escala`, `/relatorios`) aplicando o prefixo definido no atributo `base-path`.

#### Scenario: Navegação interna sob base-path do Shell
- **WHEN** `base-path="/sundayschool"` está definido e o usuário clica em uma sala
- **THEN** o Web Component atualiza a URL do navegador para `/sundayschool/rooms/<id>` via History API e renderiza a tela da sala sem recarregar a página

#### Scenario: Deep link recebido via atributo route
- **WHEN** o Shell monta `<genova-sundayschool-app base-path="/sundayschool" route="/rooms/1">`
- **THEN** o Web Component renderiza diretamente a tela da sala `1`

### Requirement: Sincronização com histórico do navegador
O Web Component SHALL reagir a eventos `popstate` do navegador e alterações do atributo `route` para manter a view sincronizada com os botões Voltar/Avançar.

#### Scenario: Usuário aciona Voltar no navegador
- **WHEN** o usuário navega de `/sundayschool` para `/sundayschool/rooms/1` e clica em Voltar
- **THEN** o evento `popstate` faz o Web Component retornar à listagem de salas (`/`)
