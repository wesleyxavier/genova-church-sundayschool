import { test, expect } from '@playwright/test';

test.describe('Tela da sala', () => {
  test.use({ viewport: { width: 1280, height: 900 } });

  test('rota /rooms/1 responde 200 e mostra a sala', async ({ page }) => {
    const res = await page.goto('/rooms/1');
    expect(res?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1, name: 'Adultos — Romanos' })).toBeVisible();
    await expect(page.getByText('Salão Principal · Prof. Rev. Marcos Lima · 68 alunos matriculados')).toBeVisible();
  });

  test('exibe seções de chamadas e alunos', async ({ page }) => {
    await page.goto('/rooms/1');
    await expect(page.getByRole('heading', { name: 'Chamadas registradas' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Alunos na lista de chamada' })).toBeVisible();
    await expect(page.getByRole('paragraph').filter({ hasText: 'Adriana Barbosa' })).toBeVisible();
  });

  test('imprimir lista mostra aviso', async ({ page }) => {
    await page.goto('/rooms/1');
    await page.getByRole('button', { name: 'Imprimir lista de chamada' }).click();
    await expect(page.getByRole('status')).toContainText('Folha de chamada');
  });

  test('voltar leva para Salas', async ({ page }) => {
    await page.goto('/rooms/1');
    await page.getByRole('link', { name: 'Voltar para Salas' }).click();
    await expect(page).toHaveURL('/');
  });

  test('sala inexistente mostra erro amigável', async ({ page }) => {
    await page.goto('/rooms/999');
    await expect(page.getByRole('heading', { name: 'Sala não encontrada' })).toBeVisible();
  });
});
