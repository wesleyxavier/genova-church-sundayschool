This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


## Web Component (micro-frontend)

A EBD também é publicada como o Custom Element `<genova-sundayschool-app>`, carregável sob demanda por um Shell (ex.: `genova-church-shell`). O app Next.js (`npm run dev`) continua funcionando standalone com as mesmas telas.

### Build

```bash
npm run build:wc
```

Gera `dist/genova-sundayschool-app.js` (ESM auto-contido, CSS Tailwind v4 embutido). Config em `vite.wc.config.ts`; entrada em `src/wc/index.tsx`. O bundle registra o elemento de forma idempotente (importar duas vezes não lança erro).

### Uso

```html
<genova-sundayschool-app base-path="/sundayschool" theme="dark" route="/rooms/1" embedded="true"></genova-sundayschool-app>
<script type="module" src="/genova-sundayschool-app.js"></script>
```

| Atributo | Valores | Efeito |
| --- | --- | --- |
| `base-path` | ex.: `/sundayschool` (padrão: vazio) | Prefixo das URLs do navegador. A navegação interna usa History API (`pushState`) e reage a `popstate` (Voltar/Avançar). |
| `theme` | `light` (padrão) \| `dark` | Aplica a classe `dark` no container interno do Shadow DOM, sem vazar estilos para o host. |
| `route` | ex.: `/rooms/1` | Rota inicial (deep link). Mudar o atributo navega internamente sem alterar a URL do host. |
| `embedded` | `true` | Oculta Sidebar, MobileNav e Header próprios; só o conteúdo da EBD é renderizado (a navegação global é do host). |

Rotas suportadas: `/`, `/rooms/:id`, `/members`, `/members/new`, `/members/:id`. `/chamadas`, `/escala` e `/relatorios` aparecem no menu, mas ainda não têm tela (mostram aviso no Web Component).

### Notas

- `@font-face` e `@property` não funcionam dentro de Shadow DOM. O bundle injeta uma vez no `<head>` do host os links do Google Fonts (Alata, Instrument Sans, Spline Sans Mono, Material Symbols Outlined) e as regras `@property` do Tailwind.
- Navegação: as telas usam `AppLink`, `useRouter`, `usePathname` e `useParams` de `app/lib/navigation.tsx` (sem `next/link`/`next/navigation`). No Next.js, `app/lib/next-navigation.tsx` alimenta o mesmo contexto; no Web Component, `NavigationProvider` usa a History API.

### Testes

```bash
npm run build && npm run build:wc
npx next start -p 3000        # em outro terminal (e2e das telas Next.js)
npx playwright test           # tests/e2e (Next.js) + tests/wc (Web Component)
npx playwright test tests/wc  # só o Web Component (não precisa do servidor Next.js)
```
