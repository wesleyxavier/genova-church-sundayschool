# Spec Delta

## Purpose

Expor a aplicação Sunday School como um Custom Element HTML (`<genova-sundayschool-app>`) empacotado em bundle ESM independente, permitindo carregamento sob demanda (lazy loading) e isolamento de estilos em qualquer host Next.js.

## ADDED Requirements

### Requirement: Registro de Custom Element
O bundle do micro-frontend SHALL registrar o Custom Element `<genova-sundayschool-app>` no `customElements` global ao ser carregado, de forma idempotente.

#### Scenario: Registro inicial no navegador
- **WHEN** o script do bundle é carregado e `<genova-sundayschool-app>` ainda não está registrado
- **THEN** o elemento é registrado via `customElements.define('genova-sundayschool-app', ...)` e renderiza a interface da EBD ao ser inserido no DOM

#### Scenario: Carregamento duplicado do script
- **WHEN** o script é importado novamente quando `<genova-sundayschool-app>` já existe em `customElements`
- **THEN** o registro não lança exceção e reutiliza a definição existente

### Requirement: Isolamento de estilos e tema reativo
O Custom Element SHALL encapsular seus estilos Tailwind v4 via Shadow DOM e reagir às mudanças do atributo `theme` (`light` ou `dark`).

#### Scenario: Propagação de tema escuro pelo Shell
- **WHEN** o atributo `theme="dark"` é definido ou atualizado em `<genova-sundayschool-app>`
- **THEN** o container interno do Shadow DOM aplica a classe `dark` e os tokens de cor escuros sem vazar estilos para fora do elemento

### Requirement: Modo embutido sem shell global duplicado
O Custom Element SHALL ocultar a barra lateral e navegação mobile próprias quando montado com atributo `embedded="true"` (ou dentro do Shell), delegando a navegação global ao host.

#### Scenario: Montagem dentro do Shell Next.js
- **WHEN** `<genova-sundayschool-app embedded="true">` é montado pelo Shell
- **THEN** apenas o conteúdo de negócio da EBD é renderizado, sem duplicar Sidebar ou MobileNav
