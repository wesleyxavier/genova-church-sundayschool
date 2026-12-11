import { test, expect } from '@playwright/test';

test.describe('Members Listing', () => {
  test.use({ viewport: { width: 1280, height: 900 } });

  test('should display members page', async ({ page }) => {
    await page.goto('/members');
    // Page has search input and filter chips
    await expect(page.getByPlaceholder('Buscar por nome, CPF, telefone...')).toBeVisible();
  });

  test('should display search bar', async ({ page }) => {
    await page.goto('/members');
    const search = page.getByPlaceholder('Buscar por nome, CPF, telefone...');
    await expect(search).toBeVisible();
  });

  test('should display filter chips', async ({ page }) => {
    await page.goto('/members');
    const filters = page.locator('div.flex-wrap button');
    await expect(filters).toHaveCount(4); // Todos, Ativo, Inativo, Ausente
  });

  test('should display filter chip labels', async ({ page }) => {
    await page.goto('/members');
    const filters = page.locator('div.flex-wrap button');
    const labels = await filters.allTextContents();
    expect(labels).toContain('Todos');
    expect(labels).toContain('Ativo');
    expect(labels).toContain('Inativo');
    expect(labels).toContain('Ausente');
  });

  test('should filter members by search', async ({ page }) => {
    await page.goto('/members');
    const search = page.getByPlaceholder('Buscar por nome, CPF, telefone...');
    await search.fill('Ana');
    // Should show only members matching "Ana" — Ana Silva is id 1
    const firstMember = page.locator('a').filter({ hasText: 'Ana Silva' }).first();
    await expect(firstMember).toBeVisible();
  });

  test('should filter members by search — no results', async ({ page }) => {
    await page.goto('/members');
    const search = page.getByPlaceholder('Buscar por nome, CPF, telefone...');
    await search.fill('NaoExiste12345');
    await expect(page.locator('p:has-text("Nenhum membro encontrado")')).toBeVisible();
  });

  test('should filter by "Ativo" status', async ({ page }) => {
    await page.goto('/members');
    // Use exact match to avoid matching "Inativo"
    await page.getByRole('button', { name: 'Ativo', exact: true }).click();
    // All visible member links should be active members
    const memberLinks = page.locator('a').filter({ has: page.locator('span:has-text("Ativo")') });
    const count = await memberLinks.count();
    expect(count).toBeGreaterThan(0);
  });

  test('should filter by "Inativo" status', async ({ page }) => {
    await page.goto('/members');
    await page.locator('div.flex-wrap button:has-text("Inativo")').click();
    const memberLinks = page.locator('a').filter({ has: page.locator('span:has-text("Inativo")') });
    const count = await memberLinks.count();
    expect(count).toBeGreaterThan(0);
  });

  test('should filter by "Ausente" status', async ({ page }) => {
    await page.goto('/members');
    await page.locator('div.flex-wrap button:has-text("Ausente")').click();
    const memberLinks = page.locator('a').filter({ has: page.locator('span:has-text("Ausente")') });
    const count = await memberLinks.count();
    expect(count).toBeGreaterThan(0);
  });

  test('should navigate to member detail on click', async ({ page }) => {
    await page.goto('/members');
    // First member in the list is Ana Silva (id: 1)
    const firstMember = page.locator('a').filter({ hasText: 'Ana Silva' }).first();
    await firstMember.click();
    await page.waitForURL('/members/1');
    // Page heading is "Editar Membro — Maria Silva"
    await expect(page.getByRole('heading', { name: 'Editar Membro' })).toBeVisible();
  });

  test('should navigate to new member form', async ({ page }) => {
    await page.goto('/members');
    await page.locator('a:has-text("Adicionar Membro")').click();
    await page.waitForURL('/members/new');
    await expect(page.getByRole('heading', { name: 'Novo Membro' })).toBeVisible();
  });

  test('should display alphabetical index', async ({ page }) => {
    await page.goto('/members');
    // Desktop sidebar has letter buttons
    const letterButtons = page.locator('nav[aria-label="Índice alfabético"] button');
    const count = await letterButtons.count();
    expect(count).toBeGreaterThan(0);
  });

  test('should display member rows with initials', async ({ page }) => {
    await page.goto('/members');
    // Member cards have avatar divs with initials
    const avatars = page.locator('div.rounded-full').filter({ hasText: /^[A-Z]{2}$/ });
    await expect(avatars.first()).toBeVisible();
  });
});
