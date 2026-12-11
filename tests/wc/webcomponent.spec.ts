import fs from 'node:fs';
import path from 'node:path';
import { test, expect, type Page } from '@playwright/test';

/**
 * Testes do Web Component <genova-sundayschool-app>.
 * Pré-requisito: `npm run build:wc` (gera dist/genova-sundayschool-app.js).
 * Não depende do servidor Next.js: a página host e o bundle são servidos via page.route.
 */
const BUNDLE = path.resolve(__dirname, '../../dist/genova-sundayschool-app.js');
const ORIGIN = 'http://wc.test';

function hostPage(attrs: string, extraScript = ''): string {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Shell</title></head>
<body>
  <p id="shell-marker">Shell host</p>
  <genova-sundayschool-app ${attrs}></genova-sundayschool-app>
  <script type="module" src="/genova-sundayschool-app.js"></script>
  ${extraScript}
</body></html>`;
}

async function mount(page: Page, attrs: string, url = '/sundayschool', extraScript = '') {
  test.skip(!fs.existsSync(BUNDLE), 'Rode `npm run build:wc` antes dos testes do Web Component.');
  await page.route(`${ORIGIN}/**`, async (route) => {
    const { pathname } = new URL(route.request().url());
    if (pathname === '/genova-sundayschool-app.js') {
      return route.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(BUNDLE) });
    }
    return route.fulfill({ contentType: 'text/html', body: hostPage(attrs, extraScript) });
  });
  // Fontes externas fora do escopo do teste.
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (route) => route.fulfill({ contentType: 'text/css', body: '' }));
  await page.goto(ORIGIN + url);
}

test.describe('Web Component <genova-sundayschool-app>', () => {
  test.use({ viewport: { width: 1280, height: 900 } });

  test('registra o Custom Element com Shadow DOM e renderiza a tela de salas', async ({ page }) => {
    await mount(page, 'base-path="/sundayschool"');
    const hasShadow = await page.evaluate(() => {
      const el = document.querySelector('genova-sundayschool-app')!;
      return !!customElements.get('genova-sundayschool-app') && !!el.shadowRoot;
    });
    expect(hasShadow).toBe(true);
    await expect(page.getByRole('heading', { level: 1, name: 'Escola Bíblica' })).toBeVisible();
    await expect(page.getByRole('region', { name: 'Salas da Escola Bíblica' }).locator('article')).toHaveCount(6);
  });

  test('carregar o bundle duas vezes não lança exceção', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await mount(page, 'base-path="/sundayschool"');
    await expect(page.getByRole('heading', { level: 1, name: 'Escola Bíblica' })).toBeVisible();
    await page.evaluate(() => import(`/genova-sundayschool-app.js?again=${Date.now()}`));
    expect(errors).toEqual([]);
  });

  test('theme=dark aplica a classe dark no container interno e reage a mudanças', async ({ page }) => {
    await mount(page, 'base-path="/sundayschool" theme="dark"');
    const root = page.locator('genova-sundayschool-app .genova-wc-root');
    await expect(root).toHaveClass(/dark/);
    // Não vaza para fora do elemento.
    expect(await page.evaluate(() => document.documentElement.classList.contains('dark'))).toBe(false);
    await page.evaluate(() => document.querySelector('genova-sundayschool-app')!.setAttribute('theme', 'light'));
    await expect(root).not.toHaveClass(/dark/);
  });

  test('estilos Tailwind ficam encapsulados no Shadow DOM', async ({ page }) => {
    await mount(page, 'base-path="/sundayschool"');
    await expect(page.getByRole('heading', { level: 1, name: 'Escola Bíblica' })).toBeVisible();
    const leaked = await page.evaluate(() => [...document.styleSheets].some((s) => {
      try { return [...s.cssRules].some((r) => r.cssText.includes('--color-light-brand')); } catch { return false; }
    }));
    expect(leaked).toBe(false);
  });

  test('embedded="true" oculta Sidebar, MobileNav e Header próprios', async ({ page }) => {
    await mount(page, 'base-path="/sundayschool" embedded="true"');
    await expect(page.getByRole('heading', { level: 1, name: 'Escola Bíblica' })).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Navegação principal' })).toHaveCount(0);
    await expect(page.getByRole('navigation', { name: 'Navegação mobile' })).toHaveCount(0);
    await expect(page.getByText('App para igreja - foco Ipb')).toHaveCount(0);
  });

  test('sem embedded exibe a navegação própria', async ({ page }) => {
    await mount(page, 'base-path="/sundayschool"');
    await expect(page.getByRole('navigation', { name: 'Navegação principal' })).toBeVisible();
  });

  test('clicar em uma sala atualiza a URL sob base-path via History API, sem recarregar', async ({ page }) => {
    await mount(page, 'base-path="/sundayschool"');
    await page.evaluate(() => { (window as unknown as { __noReload: boolean }).__noReload = true; });
    await page.getByRole('link', { name: 'Abrir sala' }).first().click();
    await expect(page).toHaveURL(/\/sundayschool\/rooms\/\d+$/);
    await expect(page.getByRole('link', { name: 'Voltar para Salas' }).first()).toBeVisible();
    expect(await page.evaluate(() => (window as unknown as { __noReload?: boolean }).__noReload)).toBe(true);
  });

  test('Voltar do navegador retorna à listagem de salas (popstate)', async ({ page }) => {
    await mount(page, 'base-path="/sundayschool"');
    await page.getByRole('link', { name: 'Abrir sala' }).first().click();
    await expect(page).toHaveURL(/\/sundayschool\/rooms\/\d+$/);
    await page.goBack();
    await expect(page).toHaveURL(`${ORIGIN}/sundayschool`);
    await expect(page.getByRole('heading', { level: 1, name: 'Escola Bíblica' })).toBeVisible();
    await page.goForward();
    await expect(page).toHaveURL(/\/sundayschool\/rooms\/\d+$/);
  });

  test('deep link via atributo route renderiza a sala direto', async ({ page }) => {
    await mount(page, 'base-path="/sundayschool" route="/rooms/1"');
    await expect(page.getByRole('heading', { level: 1, name: 'Adultos — Romanos' })).toBeVisible();
  });

  test('alterar o atributo route navega internamente', async ({ page }) => {
    await mount(page, 'base-path="/sundayschool"');
    await expect(page.getByRole('heading', { level: 1, name: 'Escola Bíblica' })).toBeVisible();
    await page.evaluate(() => document.querySelector('genova-sundayschool-app')!.setAttribute('route', '/rooms/1'));
    await expect(page.getByRole('heading', { level: 1, name: 'Adultos — Romanos' })).toBeVisible();
  });

  test('/members → /members/new sob base-path', async ({ page }) => {
    await mount(page, 'base-path="/sundayschool" route="/members"');
    const add = page.getByRole('link', { name: /Adicionar Membro/ }).first();
    await expect(add).toBeVisible();
    await add.click();
    await expect(page).toHaveURL(`${ORIGIN}/sundayschool/members/new`);
  });

  test('/members → /members/[id] sob base-path', async ({ page }) => {
    await mount(page, 'base-path="/sundayschool" route="/members"');
    const first = page.locator('a[href^="/sundayschool/members/"]:not([href$="/new"])').first();
    await expect(first).toBeVisible();
    await first.click();
    await expect(page).toHaveURL(/\/sundayschool\/members\/\d+$/);
  });

  test('rota desconhecida mostra mensagem amigável', async ({ page }) => {
    await mount(page, 'base-path="/sundayschool" route="/nao-existe"');
    await expect(page.getByText('Página não encontrada.')).toBeVisible();
  });
});
