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
  swapScheduleAssignment,
  recordRoomAttendance,
  registerPerson,
  attachLessonMaterial,
  getStudentEnrolledRoom,
  listStudentRoomMaterials,
  setRoomYoutubeLink,
  getRoomYoutubeLink,
  calculateStudentAttendanceSummary,
  recordChildCheckIn,
  recordChildCheckOut,
  getChildCheckinForSunday,
  getGuardianChildOverview,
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

  describe("Visão Professor: troca de escala com regra de 1 minuto", () => {
    it("permite professor trocar escala até 1 minuto antes do início do momento", () => {
      let state = createInitialDomainState();
      state = setSundaySchedule(state, "2026-12-14", [
        { moment: "Aulas", startTime: "09:15", endTime: "10:00" },
      ]);
      const assigned = assignScheduleSlot(state, {
        sundayDate: "2026-12-14",
        moment: "Aulas",
        kind: "professor",
        targetName: "Adultos — Romanos",
        personName: "Prof. Marcos Lima",
      });
      if (!assigned.ok) throw new Error("unexpected");
      const assignmentId = assigned.state.assignments[0].id;

      const twoMinutesBefore = new Date("2026-12-14T09:13:00");
      const swapped = swapScheduleAssignment(assigned.state, {
        assignmentId,
        newPersonName: "Prof. Daniel Costa",
        actorRole: "professor",
        now: twoMinutesBefore,
      });

      expect(swapped.ok).toBe(true);
      if (!swapped.ok) return;
      expect(swapped.state.assignments[0].personName).toBe("Prof. Daniel Costa");
      expect(swapped.state.exceptions).toHaveLength(1);
      expect(swapped.state.exceptions[0].type).toBe("troca");
    });

    it("bloqueia professor de trocar escala com menos de 1 minuto para o início", () => {
      let state = createInitialDomainState();
      state = setSundaySchedule(state, "2026-12-14", [
        { moment: "Aulas", startTime: "09:15", endTime: "10:00" },
      ]);
      const assigned = assignScheduleSlot(state, {
        sundayDate: "2026-12-14",
        moment: "Aulas",
        kind: "professor",
        targetName: "Adultos — Romanos",
        personName: "Prof. Marcos Lima",
      });
      if (!assigned.ok) throw new Error("unexpected");
      const assignmentId = assigned.state.assignments[0].id;

      const thirtySecondsBefore = new Date("2026-12-14T09:14:30");
      const swapped = swapScheduleAssignment(assigned.state, {
        assignmentId,
        newPersonName: "Prof. Daniel Costa",
        actorRole: "professor",
        now: thirtySecondsBefore,
      });

      expect(swapped.ok).toBe(false);
      if (!swapped.ok) {
        expect(swapped.error).toContain("1 minuto");
      }
    });

    it("permite administrador trocar escala mesmo após o prazo de 1 minuto", () => {
      let state = createInitialDomainState();
      state = setSundaySchedule(state, "2026-12-14", [
        { moment: "Aulas", startTime: "09:15", endTime: "10:00" },
      ]);
      const assigned = assignScheduleSlot(state, {
        sundayDate: "2026-12-14",
        moment: "Aulas",
        kind: "professor",
        targetName: "Adultos — Romanos",
        personName: "Prof. Marcos Lima",
      });
      if (!assigned.ok) throw new Error("unexpected");
      const assignmentId = assigned.state.assignments[0].id;

      const afterStart = new Date("2026-12-14T09:20:00");
      const swapped = swapScheduleAssignment(assigned.state, {
        assignmentId,
        newPersonName: "Prof. Daniel Costa",
        actorRole: "admin",
        now: afterStart,
      });

      expect(swapped.ok).toBe(true);
    });
  });

  describe("Visão Professor: chamada, cadastro unificado e material da aula", () => {
    it("registra presença dos alunos matriculados e visitantes na sala", () => {
      let state = createInitialDomainState();
      state = createRoomForYear(state, {
        year: 2026,
        name: "Adultos — Romanos",
        location: "Salão Principal",
        group: "adultos",
        teacher: "Prof. Marcos Lima",
        enrolledStudents: ["Ana Silva", "João Cardoso", "Maria Oliveira"],
      });
      const roomId = state.rooms[0].id;

      const res = recordRoomAttendance(state, {
        sundayDate: "2026-12-14",
        roomId,
        presentStudents: ["Ana Silva", "João Cardoso"],
        visitors: 1,
      });

      expect(res.ok).toBe(true);
      if (!res.ok) return;
      expect(res.state.rooms[0].present).toBe(2);
      expect(res.state.rooms[0].visitors).toBe(1);
      expect(res.state.attendanceRecords).toHaveLength(1);
      expect(res.state.attendanceRecords[0].present).toBe(2);
      expect(res.state.attendanceRecords[0].enrolled).toBe(3);
    });

    it("cadastra membro e não-membro (visitante) no CRUD unificado", () => {
      let state = createInitialDomainState();
      state = createRoomForYear(state, {
        year: 2026,
        name: "Adultos — Romanos",
        location: "Salão Principal",
        group: "adultos",
        teacher: "Prof. Marcos Lima",
      });
      const roomId = state.rooms[0].id;

      const res1 = registerPerson(state, {
        name: "Lucas Ferreira",
        kind: "nao_membro",
        phone: "11999990000",
        roomId,
      });
      expect(res1.ok).toBe(true);
      if (!res1.ok) return;

      const res2 = registerPerson(res1.state, {
        name: "Beatriz Santos",
        kind: "membro",
        roomId,
      });
      expect(res2.ok).toBe(true);
      if (!res2.ok) return;

      expect(res2.state.people).toHaveLength(2);
      expect(res2.state.rooms[0].enrolledStudents).toContain("Beatriz Santos");
      expect(res2.state.rooms[0].visitors).toBe(1);
    });

    it("anexa material da aula à sala", () => {
      const state = createInitialDomainState();
      const res = attachLessonMaterial(state, {
        roomId: "1",
        sundayDate: "2026-12-14",
        title: "Estudo Romanos 8",
        fileName: "romanos-8.pdf",
        attachedBy: "Prof. Marcos Lima",
      });

      expect(res.ok).toBe(true);
      if (!res.ok) return;
      expect(res.state.materials).toHaveLength(1);
      expect(res.state.materials[0].title).toBe("Estudo Romanos 8");
      expect(res.state.materials[0].fileName).toBe("romanos-8.pdf");
    });
  });

  describe("Visão Aluno: turma matriculada, materiais, YouTube e frequência", () => {
    it("consulta a turma matriculada do aluno no ano", () => {
      let state = createInitialDomainState();
      state = createRoomForYear(state, {
        year: 2026,
        name: "Adultos — Romanos",
        location: "Salão Principal",
        group: "adultos",
        teacher: "Prof. Marcos Lima",
        enrolledStudents: ["Ana Silva", "João Cardoso"],
      });

      const room = getStudentEnrolledRoom(state, "Ana Silva", 2026);
      expect(room).not.toBeNull();
      expect(room?.name).toBe("Adultos — Romanos");
      expect(getStudentEnrolledRoom(state, "Ana Silva", 2025)).toBeNull();
      expect(getStudentEnrolledRoom(state, "Desconhecido", 2026)).toBeNull();
    });

    it("lista materiais publicados da turma ordenados da aula mais recente para a mais antiga", () => {
      let state = createInitialDomainState();
      const m1 = attachLessonMaterial(state, {
        roomId: "1",
        sundayDate: "2026-12-07",
        title: "Romanos 7",
        fileName: "romanos-7.pdf",
        attachedBy: "Prof. Marcos Lima",
      });
      if (!m1.ok) throw new Error("Falha ao anexar m1");
      state = m1.state;

      const m2 = attachLessonMaterial(state, {
        roomId: "1",
        sundayDate: "2026-12-14",
        title: "Romanos 8",
        fileName: "romanos-8.pdf",
        attachedBy: "Prof. Marcos Lima",
      });
      if (!m2.ok) throw new Error("Falha ao anexar m2");
      state = m2.state;

      const list = listStudentRoomMaterials(state, "1");
      expect(list).toHaveLength(2);
      expect(list[0].title).toBe("Romanos 8");
      expect(list[1].title).toBe("Romanos 7");
    });

    it("registra e consulta o link da aula ao vivo ou anterior no YouTube para a turma", () => {
      let state = createInitialDomainState();
      state = setRoomYoutubeLink(state, {
        roomId: "1",
        sundayDate: "2026-12-14",
        url: "https://www.youtube.com/watch?v=ebd-romanos-8",
        title: "Aula ao vivo: Romanos 8",
        isLive: true,
      });

      const link = getRoomYoutubeLink(state, "1");
      expect(link).not.toBeNull();
      expect(link?.url).toBe("https://www.youtube.com/watch?v=ebd-romanos-8");
      expect(link?.isLive).toBe(true);
    });

    it("calcula a própria frequência do aluno na turma", () => {
      let state = createInitialDomainState();
      state = createRoomForYear(state, {
        year: 2026,
        name: "Adultos — Romanos",
        location: "Salão Principal",
        group: "adultos",
        teacher: "Prof. Marcos Lima",
        enrolledStudents: ["Ana Silva", "João Cardoso"],
      });
      const roomId = state.rooms[0].id;

      const r1 = recordRoomAttendance(state, {
        sundayDate: "2026-12-07",
        roomId,
        presentStudents: ["Ana Silva", "João Cardoso"],
        visitors: 0,
        source: "Chamada pelo celular",
      });
      if (!r1.ok) throw new Error("Falha r1");
      state = r1.state;

      const r2 = recordRoomAttendance(state, {
        sundayDate: "2026-12-14",
        roomId,
        presentStudents: ["João Cardoso"],
        visitors: 0,
        source: "Chamada pelo celular",
      });
      if (!r2.ok) throw new Error("Falha r2");
      state = r2.state;

      const summary = calculateStudentAttendanceSummary(state, "Ana Silva", roomId);
      expect(summary.totalClasses).toBe(2);
      expect(summary.presentCount).toBe(1);
      expect(summary.absentCount).toBe(1);
      expect(summary.attendanceRate).toBe(50);
    });
  });

  describe("Visão Responsável Legal: check-in/check-out infantil, materiais, YouTube e frequência", () => {
    it("registra check-in e check-out da criança vinculada no domingo", () => {
      let state = createInitialDomainState();
      state = createRoomForYear(state, {
        year: 2026,
        name: "Infantil — Sementinhas",
        location: "Sala 2",
        group: "infantil",
        teacher: "Tia Débora",
        enrolledStudents: ["Lucas Oliveira"],
      });
      const roomId = state.rooms[0].id;

      const checkIn = recordChildCheckIn(state, {
        sundayDate: "2026-12-14",
        roomId,
        childName: "Lucas Oliveira",
        guardianName: "Mariana Oliveira",
        now: new Date("2026-12-14T09:05:00.000Z"),
      });
      expect(checkIn.ok).toBe(true);
      if (!checkIn.ok) return;
      state = checkIn.state;

      const active = getChildCheckinForSunday(state, "Lucas Oliveira", "2026-12-14");
      expect(active).not.toBeNull();
      expect(active?.checkedInAt).toBe("2026-12-14T09:05:00.000Z");
      expect(active?.checkedOutAt).toBeUndefined();

      const checkOut = recordChildCheckOut(state, {
        sundayDate: "2026-12-14",
        childName: "Lucas Oliveira",
        guardianName: "Mariana Oliveira",
        now: new Date("2026-12-14T10:35:00.000Z"),
      });
      expect(checkOut.ok).toBe(true);
      if (!checkOut.ok) return;
      state = checkOut.state;

      const finished = getChildCheckinForSunday(state, "Lucas Oliveira", "2026-12-14");
      expect(finished?.checkedOutAt).toBe("2026-12-14T10:35:00.000Z");
    });

    it("retorna a visão completa do responsável legal com turma, check-in, materiais, YouTube e frequência", () => {
      let state = createInitialDomainState();
      state = createRoomForYear(state, {
        year: 2026,
        name: "Infantil — Sementinhas",
        location: "Sala 2",
        group: "infantil",
        teacher: "Tia Débora",
        enrolledStudents: ["Lucas Oliveira"],
      });
      const roomId = state.rooms[0].id;

      const m1 = attachLessonMaterial(state, {
        roomId,
        sundayDate: "2026-12-14",
        title: "A Arca de Noé",
        fileName: "arca-de-noe.pdf",
        attachedBy: "Tia Débora",
      });
      if (!m1.ok) throw new Error("Falha ao anexar material");
      state = m1.state;

      state = setRoomYoutubeLink(state, {
        roomId,
        sundayDate: "2026-12-14",
        url: "https://www.youtube.com/watch?v=ebd-infantil-noe",
        title: "História Bíblica: A Arca de Noé",
        isLive: true,
      });

      const r1 = recordRoomAttendance(state, {
        sundayDate: "2026-12-07",
        roomId,
        presentStudents: ["Lucas Oliveira"],
        visitors: 0,
        source: "Chamada pelo celular",
      });
      if (!r1.ok) throw new Error("Falha r1");
      state = r1.state;

      const checkIn = recordChildCheckIn(state, {
        sundayDate: "2026-12-14",
        roomId,
        childName: "Lucas Oliveira",
        guardianName: "Mariana Oliveira",
        now: new Date("2026-12-14T09:05:00.000Z"),
      });
      if (!checkIn.ok) throw new Error("Falha checkIn");
      state = checkIn.state;

      const overview = getGuardianChildOverview(state, {
        guardianName: "Mariana Oliveira",
        childName: "Lucas Oliveira",
        year: 2026,
        sundayDate: "2026-12-14",
      });

      expect(overview.room?.name).toBe("Infantil — Sementinhas");
      expect(overview.checkin?.checkedInAt).toBe("2026-12-14T09:05:00.000Z");
      expect(overview.materials).toHaveLength(1);
      expect(overview.materials[0].title).toBe("A Arca de Noé");
      expect(overview.youtubeLink?.url).toBe("https://www.youtube.com/watch?v=ebd-infantil-noe");
      expect(overview.attendance.totalClasses).toBe(1);
      expect(overview.attendance.presentCount).toBe(1);
      expect(overview.attendance.attendanceRate).toBe(100);
    });
  });
});
