import { test, expect } from "@playwright/test";

test.describe("Visão Responsável Legal (E2E)", () => {
  test("acompanha check-in/check-out, materiais, link YouTube e frequência da criança", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      const initialState = {
        rooms: [
          {
            id: "room-infantil-1",
            year: 2026,
            name: "Infantil — Sementinhas",
            location: "Sala 2",
            group: "infantil",
            teacher: "Tia Débora",
            enrolledStudents: ["Lucas Oliveira"],
            visitors: 0,
          },
        ],
        schedules: {},
        assignments: [],
        attendanceRecords: [
          {
            id: "att-1",
            sundayDate: "2026-12-07",
            roomId: "room-infantil-1",
            presentCount: 1,
            presentStudents: ["Lucas Oliveira"],
            visitors: 0,
            source: "Chamada pelo celular",
          },
        ],
        people: [],
        materials: [
          {
            id: "mat-1",
            roomId: "room-infantil-1",
            sundayDate: "2026-12-14",
            title: "A Arca de Noé",
            fileName: "arca-de-noe.pdf",
            attachedBy: "Tia Débora",
            attachedAt: "2026-12-14T08:00:00.000Z",
          },
        ],
        youtubeLinks: {
          "room-infantil-1": {
            roomId: "room-infantil-1",
            sundayDate: "2026-12-14",
            url: "https://www.youtube.com/watch?v=ebd-infantil-noe",
            title: "História Bíblica: A Arca de Noé",
            isLive: true,
          },
        },
        childCheckins: [],
        exceptions: [],
      };
      window.localStorage.setItem("genova.sundayschool.domain.v1", JSON.stringify(initialState));
    });

    await page.goto("/responsavel");

    await expect(page.getByRole("heading", { name: "Visão Responsável Legal" })).toBeVisible();
    await expect(page.getByText("Infantil — Sementinhas")).toBeVisible();
    await expect(page.getByText("A Arca de Noé", { exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Assistir no YouTube" })).toHaveAttribute(
      "href",
      "https://www.youtube.com/watch?v=ebd-infantil-noe"
    );
    await expect(page.getByText("100%")).toBeVisible();

    await page.getByRole("button", { name: "Registrar Check-in" }).click();
    await expect(page.getByText("Check-in ativo")).toBeVisible();

    await page.getByRole("button", { name: "Registrar Check-out" }).click();
    await expect(page.getByText("Check-out concluído")).toBeVisible();
  });
});
