# Proposal

## Why

O ecossistema Genova Church precisa unificar a navegação dos seus apps independentes sob um Shell 100% Next.js (`genova-church-shell`), carregando cada área sob demanda (lazy loading) como Web Component — seguindo o padrão de micro-frontend do `genovalv.app.transport`. Hoje `genova-church-sundayschool` roda apenas como app Next.js isolado, acoplando o layout global (Sidebar/MobileNav/Header) às telas de negócio da EBD.

## What Changes

- Expor `genova-church-sundayschool` como um Custom Element (`<genova-sundayschool-app>`) com suporte a Shadow DOM (ou isolamento de estilos), atributos reativos (`base-path`, `theme`, `route`) e roteamento interno client-side para todas as páginas de EBD (`/`, `/rooms/[id]`, `/members`, `/members/new`, `/members/[id]`, `/chamadas`, `/escala`, `/relatorios`).
- Gerar bundle JS/CSS standalone (ESM) pronto para ser carregado sob demanda (lazy loading) pelo `genova-church-shell`.
- Desacoplar o shell global (Sidebar/MobileNav) da casca do micro-app quando montado dentro do `genova-church-shell`, mantendo compatibilidade para execução standalone em desenvolvimento.
- **BREAKING**: Rotas internas do EBD passam a operar sob `base-path` configurável (ex: `/sundayschool`) quando montadas no Shell, em vez de assumirem sempre a raiz `/`.

## Capabilities

### New Capabilities
- `webcomponent-bundle`: Build e registro do Custom Element `<genova-sundayschool-app>` com encapsulamento de estilos Tailwind v4, sincronização de tema (`light`/`dark`) e contrato de atributos/eventos com o Shell.
- `microfrontend-routing`: Roteamento interno client-side no Web Component respeitando `base-path` e sincronizando navegação com a URL do navegador sem `next/link` acoplado ao Next.js do host.

### Modified Capabilities

## Impact

- `genova-church-sundayschool/app/` (componentes de layout, navegação e páginas adaptados para rodar dentro do Web Component sem depender do App Router em runtime de micro-frontend).
- `genova-church-sundayschool/package.json` e configuração de build do bundle Web Component (ex: script `build:wc` gerando artefato em `public/` ou `dist/` para consumo do Shell).
- Alinhado com a atualização do PRD `docs/prd/genova-church.md` (Spec 01).
