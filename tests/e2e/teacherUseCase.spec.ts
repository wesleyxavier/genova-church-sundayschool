import { test, expect } from "@playwright/test";

test.describe("Visão Professor — Caminho Feliz", () => {
  test("acessa escala, realiza troca de escala, faz chamada, cadastra visitante e anexa material", async ({
    page,
  }) => {
    // 1. Acessar /escala e confirmar turma e horário do domingo
    await page.goto("/escala");
    await expect(page.getByRole("heading", { name: "Escala e Cronograma" })).toBeVisible();
    await expect(page.getByText("Adultos — Romanos")).toBeVisible();

    // 2. Realizar troca de escala com outro professor
    const swapButtons = page.getByRole("button", { name: "Trocar escala" });
    await swapButtons.nth(1).click();
    await page.getByLabel("Novo professor ou responsável").fill("Prof. Daniel Costa");
    await page.getByRole("button", { name: "Confirmar troca" }).click();
    await expect(page.getByText("Troca de escala realizada com sucesso.")).toBeVisible();
    await expect(page.getByText("Prof. Daniel Costa")).toBeVisible();

    // 3. Acessar /rooms/1, marcar presença, cadastrar visitante e anexar material
    await page.goto("/rooms/1");
    await expect(page.getByRole("heading", { name: "Adultos — Romanos" })).toBeVisible();

    // Marcar presença de alunos
    const checkboxes = page.locator('section[aria-labelledby="visao-professor-chamada"] input[type="checkbox"]');
    await checkboxes.first().check();
    await page.getByLabel("Quantidade de visitantes").fill("1");
    await page.getByRole("button", { name: "Salvar chamada" }).click();
    await expect(page.getByText("Chamada salva: 1 presentes e 1 visitantes.")).toBeVisible();

    // Cadastrar visitante (não-membro) no CRUD unificado
    await page.getByLabel("Nome da pessoa").fill("Lucas Ferreira");
    await page.getByLabel("Tipo de pessoa").selectOption("nao_membro");
    await page.getByLabel("Telefone").fill("11999990000");
    await page.getByRole("button", { name: "Cadastrar pessoa" }).click();
    await expect(page.getByText("Lucas Ferreira cadastrado(a) como nao_membro.")).toBeVisible();

    // Anexar material da aula
    await page.getByLabel("Título do material").fill("Estudo Romanos 8");
    await page.getByLabel("Nome do arquivo").fill("romanos-8.pdf");
    await page.getByRole("button", { name: "Anexar material" }).click();
    await expect(page.getByText('Material "Estudo Romanos 8" anexado.')).toBeVisible();
    await expect(page.getByText("Estudo Romanos 8 (romanos-8.pdf)")).toBeVisible();
  });
});
