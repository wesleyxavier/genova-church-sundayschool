import { test, expect } from "@playwright/test";

test.describe("Visão Aluno — caminho feliz", () => {
  test("aluno visualiza turma matriculada, abre material, vê link do YouTube e consulta sua frequência", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      const state = {
        rooms: [
          {
            id: "1",
            year: 2026,
            location: "Salão Principal",
            name: "Adultos — Romanos",
            group: "adultos",
            teacher: "Prof. Marcos Lima",
            enrolledStudents: ["Ana Silva", "João Cardoso"],
            present: 2,
            visitors: 0,
          },
        ],
        schedules: {},
        assignments: [],
        publishedSundays: {},
        attendanceRecords: [
          {
            id: "att-1",
            sundayDate: "2026-12-14",
            roomId: "1",
            roomName: "Adultos — Romanos",
            teacher: "Prof. Marcos Lima",
            present: 2,
            enrolled: 2,
            visitors: 0,
            source: "Chamada pelo celular",
            presentStudents: ["Ana Silva", "João Cardoso"],
          },
        ],
        exceptions: [],
        people: [],
        materials: [
          {
            id: "mat-1",
            roomId: "1",
            sundayDate: "2026-12-14",
            title: "Estudo Romanos 8",
            fileName: "romanos-8.pdf",
            attachedBy: "Prof. Marcos Lima",
            attachedAt: "2026-12-14T08:00:00.000Z",
          },
        ],
        youtubeLinks: {
          "1": {
            roomId: "1",
            sundayDate: "2026-12-14",
            url: "https://www.youtube.com/watch?v=ebd-romanos-8",
            title: "Aula ao vivo: Romanos 8",
            isLive: true,
          },
        },
      };
      window.localStorage.setItem("genova.sundayschool.domain.v1", JSON.stringify(state));
    });

    await page.goto("/aluno");

    await expect(page.getByRole("heading", { name: "Visão do Aluno" })).toBeVisible();
    await expect(page.getByLabel("Turma matriculada")).toContainText("Adultos — Romanos");
    await expect(page.getByLabel("Turma matriculada")).toContainText("Marcos Lima");

    await expect(page.getByLabel("Minha frequência")).toContainText("100%");

    const ytLink = page.getByRole("link", { name: "Assistir no YouTube" });
    await expect(ytLink).toHaveAttribute("href", "https://www.youtube.com/watch?v=ebd-romanos-8");

    await page.getByRole("button", { name: "Abrir material" }).click();
    await expect(page.getByRole("region", { name: "Visualização do material" })).toContainText(
      "romanos-8.pdf"
    );
  });
});
