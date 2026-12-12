import { describe, it, expect } from "vitest";
import {
  createInitialDomainState,
  createRoomForYear,
  copyRoomsFromPreviousYear,
  setSundaySchedule,
  assignScheduleSlot,
  publishSchedule,
  consolidateAttendanceReport,
  consolidateExceptionsReport,
  type SundaySchoolDomainState,
} from "../../app/lib/sundayschool-domain";

describe("sundayschool-domain", () => {
  describe("Turmas por ano e cópia do ano anterior", () => {
    it("cria uma nova turma para um ano específico", () => {
      const state = createInitialDomainState();
      const next = createRoomForYear(state, {
        year: 2027,
        name: "Jovens — Apologética",
        location: "Sala 3",
        group: "adultos",
        teacher: "Prof. Bruno Mendes",
      });

      const rooms2027 = next.rooms.filter((r) => r.year === 2027);
      expect(rooms2027).toHaveLength(1);
      expect(rooms2027[0].name).toBe("Jovens — Apologética");
      expect(rooms2027[0].location).toBe("Sala 3");
      expect(rooms2027[0].enrolledStudents).toEqual([]);
    });

    it("copia turmas e alunos matriculados do ano anterior para o novo ano", () => {
      let state = createInitialDomainState();
      state = createRoomForYear(state, {
        year: 2026,
        name: "Adultos — Romanos",
        location: "Salão Principal",
        group: "adultos",
        teacher: "Prof. Marcos Lima",
        enrolledStudents: ["Ana Silva", "João Cardoso"],
      });

      const next = copyRoomsFromPreviousYear(state, 2026, 2027);
      const rooms2027 = next.rooms.filter((r) => r.year === 2027);
      expect(rooms2027).toHaveLength(1);
      expect(rooms2027[0].name).toBe("Adultos — Romanos");
      expect(rooms2027[0].enrolledStudents).toEqual(["Ana Silva", "João Cardoso"]);
      expect(rooms2027[0].id).not.toBe(state.rooms.find((r) => r.year === 2026)?.id);
    });
  });

  describe("Cronograma do domingo, escala e bloqueio de conflito", () => {
    it("define cronograma padrão (Abertura, Aulas, Encerramento) e aloca professor e rito do salão", () => {
      let state = createInitialDomainState();
      state = setSundaySchedule(state, "2026-12-14", [
        { moment: "Abertura", startTime: "09:00", endTime: "09:15" },
        { moment: "Aulas", startTime: "09:15", endTime: "10:00" },
        { moment: "Encerramento", startTime: "10:00", endTime: "10:15" },
      ]);

      const res1 = assignScheduleSlot(state, {
        sundayDate: "2026-12-14",
        moment: "Abertura",
        kind: "rito",
        targetName: "Oração Inicial",
        personName: "Ana Silva",
      });
      expect(res1.ok).toBe(true);
      if (!res1.ok) return;

      const res2 = assignScheduleSlot(res1.state, {
        sundayDate: "2026-12-14",
        moment: "Aulas",
        kind: "professor",
        targetName: "Adultos — Romanos",
        personName: "Ana Silva",
      });
      expect(res2.ok).toBe(true);
    });

    it("bloqueia conflito quando a mesma pessoa é escalada no mesmo momento do mesmo domingo", () => {
      let state: SundaySchoolDomainState = createInitialDomainState();
      const res1 = assignScheduleSlot(state, {
        sundayDate: "2026-12-14",
        moment: "Aulas",
        kind: "professor",
        targetName: "Adultos — Romanos",
        personName: "Prof. Marcos Lima",
      });
      expect(res1.ok).toBe(true);
      if (!res1.ok) return;
      state = res1.state;

      const res2 = assignScheduleSlot(state, {
        sundayDate: "2026-12-14",
        moment: "Aulas",
        kind: "professor",
        targetName: "Jovens — Cosmovisão",
        personName: "Prof. Marcos Lima",
      });
      expect(res2.ok).toBe(false);
      if (!res2.ok) {
        expect(res2.error).toContain("Conflito");
      }
    });
  });

  describe("Publicação da escala", () => {
    it("publica a escala de um domingo marcando status como publicada", () => {
      let state = createInitialDomainState();
      const res = assignScheduleSlot(state, {
        sundayDate: "2026-12-14",
        moment: "Abertura",
        kind: "rito",
        targetName: "Boas-vindas",
        personName: "Daniel Costa",
      });
      if (!res.ok) throw new Error("unexpected");
      state = publishSchedule(res.state, "2026-12-14");

      expect(state.publishedSundays["2026-12-14"]).toBe(true);
    });
  });

  describe("Consolidação de relatórios de presença e exceções", () => {
    it("consolida totais de presença, matriculados, visitantes e percentual", () => {
      const state = createInitialDomainState({
        attendanceRecords: [
          {
            id: "c1",
            sundayDate: "2026-12-07",
            roomId: "1",
            roomName: "Adultos — Romanos",
            teacher: "Prof. Marcos Lima",
            present: 54,
            enrolled: 68,
            visitors: 2,
            source: "Chamada pelo celular",
          },
          {
            id: "c2",
            sundayDate: "2026-12-07",
            roomId: "2",
            roomName: "Casais — Família Cristã",
            teacher: "Prof. Daniel Costa",
            present: 28,
            enrolled: 32,
            visitors: 1,
            source: "Importada via CSV",
          },
        ],
      });

      const report = consolidateAttendanceReport(state);
      expect(report.totalPresent).toBe(82);
      expect(report.totalEnrolled).toBe(100);
      expect(report.totalVisitors).toBe(3);
      expect(report.attendancePct).toBe(82);
    });

    it("consolida exceções (trocas de professor e domingos sem aula)", () => {
      const state = createInitialDomainState({
        exceptions: [
          {
            id: "e1",
            sundayDate: "2026-12-14",
            type: "troca",
            description: "Prof. Bruno Mendes substituído por Prof. Lucas",
          },
          {
            id: "e2",
            sundayDate: "2026-12-28",
            type: "sem_aula",
            description: "Culto único de fim de ano",
          },
        ],
      });

      const report = consolidateExceptionsReport(state);
      expect(report.total).toBe(2);
      expect(report.swaps).toBe(1);
      expect(report.noClassSundays).toBe(1);
    });
  });
});
