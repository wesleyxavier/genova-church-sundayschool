import { test, expect } from '@playwright/test';

test.describe('Visão Administrador — Caminho Feliz', () => {
  test.use({ viewport: { width: 1280, height: 900 } });

  test('cria turma na tela inicial, configura/publica escala com validação de conflito e consulta relatórios', async ({ page }) => {
    // 1. Acessar `/` e criar uma turma
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: 'Escola Bíblica' })).toBeVisible();

    await page.getByRole('button', { name: 'Nova sala' }).click();
    await page.getByPlaceholder('Nome da turma').fill('Adultos — Atos');
    await page.getByPlaceholder('Local (ex: Sala 3)').fill('Sala 7');
    await page.getByPlaceholder('Professor').fill('Prof. Carlos');
    await page.locator('form button[type="submit"]').click();

    await expect(page.getByRole('heading', { level: 2, name: 'Adultos — Atos' })).toBeVisible();

    // 2. Acessar `/escala`, configurar cronograma, escalar professor e rito, validar conflito e publicar
    await page.goto('/escala');
    await expect(page.getByRole('heading', { level: 1, name: 'Escala e Cronograma' })).toBeVisible();

    await page.getByRole('button', { name: 'Salvar cronograma' }).click();
    await expect(page.getByText('Cronograma do domingo salvo.')).toBeVisible();

    // Escalar professor em Aulas
    await page.getByLabel('Momento').selectOption('Aulas');
    await page.getByLabel('Tipo').selectOption('professor');
    await page.getByPlaceholder('Nome da sala').fill('Adultos — Atos');
    await page.getByPlaceholder('Pessoa escalada').fill('Prof. Ana Paula');
    await page.getByRole('button', { name: 'Adicionar à escala' }).click();
    await expect(page.getByText('Alocação adicionada à escala.')).toBeVisible();

    // Validar bloqueio de conflito no mesmo momento
    await page.getByLabel('Momento').selectOption('Aulas');
    await page.getByLabel('Tipo').selectOption('rito');
    await page.getByPlaceholder('Nome do rito (ex: Oração)').fill('Oração');
    await page.getByPlaceholder('Pessoa escalada').fill('Prof. Ana Paula');
    await page.getByRole('button', { name: 'Adicionar à escala' }).click();
    await expect(page.getByText(/Conflito: Prof\. Ana Paula/i)).toBeVisible();

    // Escalar rito em outro momento (Abertura)
    await page.getByLabel('Momento').selectOption('Abertura');
    await page.getByLabel('Tipo').selectOption('rito');
    await page.getByPlaceholder('Nome do rito (ex: Oração)').fill('Oração');
    await page.getByPlaceholder('Pessoa escalada').fill('Diác. João');
    await page.getByRole('button', { name: 'Adicionar à escala' }).click();
    await expect(page.getByText('Alocação adicionada à escala.')).toBeVisible();

    // Publicar escala
    await page.getByRole('button', { name: 'Publicar escala' }).click();
    await expect(page.getByRole('button', { name: 'Escala publicada' })).toBeDisabled();

    // 3. Acessar `/relatorios` e validar abas de Presença e Exceções
    await page.goto('/relatorios');
    await expect(page.getByRole('heading', { level: 1, name: 'Relatórios' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'Resumo de Presença' })).toBeVisible();

    await page.getByRole('button', { name: 'Exceções' }).click();
    await expect(page.getByRole('heading', { level: 2 })).toContainText(/Exceções/i);
  });
});
