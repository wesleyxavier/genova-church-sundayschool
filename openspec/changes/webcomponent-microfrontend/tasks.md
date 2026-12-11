# Tasks

## 0. Branch
- [ ] 0.1 Create worktree at `worktrees/feature/webcomponent-microfrontend` from base `develop` and verify `git status` is clean

## 1. Web Component Build & Wrapper
- [ ] 1.1 Add `vite` devDependency, `vite.wc.config.ts`, and `build:wc` script in `package.json`, then verify `npm run build:wc` compiles without errors
- [ ] 1.2 Create `src/wc/index.tsx` defining `<genova-sundayschool-app>` with Shadow DOM, Tailwind v4 CSS injection, and `observedAttributes` (`base-path`, `theme`, `route`, `embedded`), verified by unit/DOM mount check

## 1.1 Commit Group 1
- [ ] 1.3 `git commit` + `git push` (requires explicit user authorization)

## 2. Micro-frontend Routing & Embedded Layout
- [ ] 2.1 Implement `NavigationProvider` and `AppLink` abstraction supporting History API with `base-path` and `popstate` sync in `app/lib/navigation.tsx`, verified by standalone `npm run build`
- [ ] 2.2 Adapt `Layout` and EBD pages (`/`, `/rooms/[id]`, `/members`, `/members/new`, `/members/[id]`, `/chamadas`, `/escala`, `/relatorios`) to use `NavigationProvider` and hide `Sidebar`/`MobileNav` when `embedded="true"`, verified by `npm run lint` and `npm run build:wc`

## 2.1 Commit Group 2
- [ ] 2.3 `git commit` + `git push` (requires explicit user authorization)

## 3. Execute Tests
- [ ] 3.1 Run Playwright E2E tests (`npx playwright test`) and verify Web Component renders `<genova-sundayschool-app>` in Shadow DOM with dark/light theme and routing

## 4. Pre-PR Checklist
- [ ] 4.1 Update `README.md` documenting `build:wc` and `<genova-sundayschool-app>` attributes/usage

## 5. Create PR
- [ ] 5.1 Commit final + push + create PR (`source: feature/webcomponent-microfrontend`, `target: develop`) (requires explicit user authorization)
