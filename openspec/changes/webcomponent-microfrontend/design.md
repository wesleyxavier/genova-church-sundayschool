# Design

## Context

`genova-church-sundayschool` é uma aplicação Next.js 16.5.0 / React 19.3.1 com Tailwind CSS v4 (`@tailwindcss/vite`). Atualmente suas páginas usam `"use client"` com `next/link`, `usePathname()` de `next/navigation` e `Layout` (`Sidebar`, `MobileNav`, `Header`). Ver `proposal.md` para motivação.

## Goals / Non-Goals

**Goals:**
- Empacotar as telas da EBD em um Custom Element `<genova-sundayschool-app>` (React 19 `createRoot` montado em Shadow DOM).
- Manter o app Next.js funcional em modo standalone para desenvolvimento local (`npm run dev`), reutilizando os mesmos componentes de página.
- Isolar CSS Tailwind v4 dentro do Shadow DOM do Web Component.
- Suportar roteamento client-side com `base-path` dinâmico.

**Non-Goals:**
- Server Components (RSC), Server Actions ou SSR dentro do Web Component (rodarão apenas no Shell Next.js).
- Compartilhamento de estado global entre micro-apps via store acoplada.

## Decisions

1. **Wrapper Custom Element com `HTMLElement` + React 19 `createRoot` em Shadow DOM**
   - *Por quê*: React 19 tem suporte nativo a Custom Elements no consumo, mas para *publicar* um Web Component isolado com `observedAttributes` (`base-path`, `theme`, `route`, `embedded`), estender `HTMLElement` e montar `createRoot(shadowRoot)` dá controle total de ciclo de vida (`connectedCallback`, `disconnectedCallback`, `attributeChangedCallback`) — equivalente ao `@angular/elements` do `genovalv.app.transport`.
   - *Alternativa considerada*: `react-to-webcomponent`. Rejeitada para evitar dependência extra e manter controle direto sobre Shadow DOM e injeção de CSS Tailwind v4.

2. **Build do bundle Web Component com Vite (`vite` + `@tailwindcss/vite`) em modo library/IIFE-ESM**
   - *Por quê*: Next.js não gera um único bundle ESM auto-contido com CSS injetável em Shadow DOM. Como `package.json` já possui `@tailwindcss/vite` (`^4.3.5`), um `vite.wc.config.ts` dedicado compila `src/wc/index.tsx` em `dist/genova-sundayschool-app.js` (ESM) com CSS inline (`?inline` ou injeção no `shadowRoot`), mantendo `next dev`/`next build` intactos.
   - *Alternativa considerada*: Next.js `output: 'export'` + wrapper. Rejeitada porque o runtime de chunks/router do Next.js conflita quando montado dentro de outro Next.js host.

3. **Abstração de roteamento (`RouterContext` / `WcLink`)**
   - *Por quê*: Páginas usam `next/link` e `usePathname()`. Criar um provider leve (`NavigationProvider`) que usa History API (`window.history.pushState` + `popstate` + `basePath`) quando montado no Web Component e delega ao Next.js quando em modo standalone evita duplicar telas.

## Risks / Trade-offs

- **Fontes e Material Symbols no Shadow DOM** → `@font-face` / Google Fonts (`Material Symbols Outlined`, `Alata`, `Instrument Sans`, `Spline Sans Mono`) declarados fora do Shadow DOM precisam estar carregados no `document` do Shell host; o Shadow DOM herda `font-family` e classes `.material-symbols-outlined` se a folha de ícones for importada ou espelhada no ShadowRoot. Mitigação: injetar link/stylesheet de ícones ou CSS base também no ShadowRoot quando necessário.
- **Tailwind v4 `@theme` e `:root` no Shadow DOM** → Variáveis CSS em `:root` funcionam através do Shadow DOM, mas `@custom-variant dark (&:where(.dark, .dark *))` precisa de `.dark` no container raiz dentro do ShadowRoot. Mitigação: aplicar classe `dark` no wrapper interno do ShadowRoot conforme atributo `theme`.
