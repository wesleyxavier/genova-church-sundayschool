import { test, expect } from '@playwright/test';

test.describe('Tela inicial (Salas)', () => {
  test.use({ viewport: { width: 1280, height: 900 } });

  test('exibe título e contexto', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: 'Escola Bíblica' })).toBeVisible();
    await expect(page.getByText('Acompanhe salas, listas impressas e importação de chamadas')).toBeVisible();
  });

  test('exibe 3 cards de resumo', async ({ page }) => {
    await page.goto('/');
    const summary = page.getByRole('region', { name: 'Resumo do domingo' });
    await expect(summary.locator('article')).toHaveCount(3);
    await expect(summary).toContainText('Presentes hoje');
    await expect(summary).toContainText('Próxima aula');
    await expect(summary).toContainText('Escala de professores');
  });

  test('exibe 3 chips de filtro', async ({ page }) => {
    await page.goto('/');
    const chips = page.getByRole('group', { name: 'Filtrar salas por faixa' }).locator('button');
    await expect(chips).toHaveCount(3);
  });

  test('lista 6 salas por padrão', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('region', { name: 'Salas da Escola Bíblica' }).locator('article')).toHaveCount(6);
  });

  test('filtra por "Adultos & Jovens" (4 salas)', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Adultos & Jovens' }).click();
    await expect(page.getByRole('region', { name: 'Salas da Escola Bíblica' }).locator('article')).toHaveCount(4);
  });

  test('filtra por "Infantil" (2 salas)', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Infantil' }).click();
    await expect(page.getByRole('region', { name: 'Salas da Escola Bíblica' }).locator('article')).toHaveCount(2);
  });

  test('card mostra detalhes da sala', async ({ page }) => {
    await page.goto('/');
    const first = page.getByRole('region', { name: 'Salas da Escola Bíblica' }).locator('article').first();
    await expect(first).toContainText('Adultos — Romanos');
    await expect(first).toContainText('Prof. Rev. Marcos Lima');
    await expect(first).toContainText('54 / 68 presentes');
  });

  test('"Abrir sala" aponta para /rooms/{id}', async ({ page }) => {
    await page.goto('/');
    const links = page.getByRole('link', { name: 'Abrir sala' });
    await expect(links).toHaveCount(6);
    await expect(links.first()).toHaveAttribute('href', '/rooms/1');
  });

  test('sidebar tem 6 itens e alterna tema', async ({ page }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Navegação principal' });
    await expect(nav.getByRole('link')).toHaveCount(6);
    await page.getByRole('button', { name: 'Tema escuro' }).click();
    await expect(page.locator('html')).toHaveClass(/dark/);
  });
});
