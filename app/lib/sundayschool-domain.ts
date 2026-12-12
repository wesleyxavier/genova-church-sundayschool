import { rooms as initialMockRooms, type RoomGroup } from "./mock-data";

export type SundayMoment = "Abertura" | "Aulas" | "Encerramento";
export type AssignmentKind = "professor" | "rito";
export type AttendanceSource = "Importada via CSV" | "Foto escaneada (IA)" | "Chamada pelo celular";
export type ExceptionType = "troca" | "sem_aula";

export interface DomainRoom {
  id: string;
  year: number;
  location: string;
  name: string;
  group: RoomGroup;
  teacher: string;
  enrolledStudents: string[];
  present?: number;
  visitors: number;
  teacherSwap?: boolean;
}

export interface SundayScheduleBlock {
  moment: SundayMoment;
  startTime: string;
  endTime: string;
}

export interface ScheduleAssignment {
  id: string;
  sundayDate: string;
  moment: SundayMoment;
  kind: AssignmentKind;
  targetName: string;
  personName: string;
}

export interface AttendanceRecord {
  id: string;
  sundayDate: string;
  roomId: string;
  roomName: string;
  teacher: string;
  present: number;
  enrolled: number;
  visitors: number;
  source: AttendanceSource;
}

export interface DomainException {
  id: string;
  sundayDate: string;
  type: ExceptionType;
  description: string;
}

export interface SundaySchoolDomainState {
  rooms: DomainRoom[];
  schedules: Record<string, SundayScheduleBlock[]>;
  assignments: ScheduleAssignment[];
  publishedSundays: Record<string, boolean>;
  attendanceRecords: AttendanceRecord[];
  exceptions: DomainException[];
}

export const DEFAULT_SUNDAY_SCHEDULE: SundayScheduleBlock[] = [
  { moment: "Abertura", startTime: "09:00", endTime: "09:15" },
  { moment: "Aulas", startTime: "09:15", endTime: "10:00" },
  { moment: "Encerramento", startTime: "10:00", endTime: "10:15" },
];

export function createInitialDomainState(
  overrides?: Partial<SundaySchoolDomainState>
): SundaySchoolDomainState {
  return {
    rooms: overrides?.rooms ?? [],
    schedules: overrides?.schedules ?? {},
    assignments: overrides?.assignments ?? [],
    publishedSundays: overrides?.publishedSundays ?? {},
    attendanceRecords: overrides?.attendanceRecords ?? [],
    exceptions: overrides?.exceptions ?? [],
  };
}

export function createSeededDomainState(): SundaySchoolDomainState {
  const seededRooms: DomainRoom[] = initialMockRooms.map((r) => ({
    id: r.id,
    year: 2026,
    location: r.location,
    name: r.name,
    group: r.group,
    teacher: r.teacher,
    enrolledStudents: Array.from({ length: r.enrolled }, (_, i) => `Aluno ${i + 1} (${r.name})`),
    present: r.present,
    visitors: r.visitors,
    teacherSwap: r.teacherSwap,
  }));

  return createInitialDomainState({
    rooms: seededRooms,
    schedules: {
      "2026-12-14": DEFAULT_SUNDAY_SCHEDULE,
    },
    assignments: [
      {
        id: "a1",
        sundayDate: "2026-12-14",
        moment: "Abertura",
        kind: "rito",
        targetName: "Oração Inicial",
        personName: "Ana Silva",
      },
      {
        id: "a2",
        sundayDate: "2026-12-14",
        moment: "Aulas",
        kind: "professor",
        targetName: "Adultos — Romanos",
        personName: "Prof. Rev. Marcos Lima",
      },
      {
        id: "a3",
        sundayDate: "2026-12-14",
        moment: "Encerramento",
        kind: "rito",
        targetName: "Avisos e Bênção",
        personName: "João Cardoso",
      },
    ],
    attendanceRecords: [
      {
        id: "c1",
        sundayDate: "2026-12-07",
        roomId: "1",
        roomName: "Adultos — Romanos",
        teacher: "Prof. Rev. Marcos Lima",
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
        teacher: "Prof. Daniel & Camila Costa",
        present: 28,
        enrolled: 32,
        visitors: 1,
        source: "Importada via CSV",
      },
      {
        id: "c3",
        sundayDate: "2026-12-07",
        roomId: "4",
        roomName: "Adolescentes — Fundamentos",
        teacher: "Prof. Fernanda Martins",
        present: 18,
        enrolled: 22,
        visitors: 1,
        source: "Foto escaneada (IA)",
      },
    ],
    exceptions: [
      {
        id: "e1",
        sundayDate: "2026-12-14",
        type: "troca",
        description: "Prof. Bruno Mendes substituído na sala Jovens — Cosmovisão",
      },
    ],
  });
}

function nextId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export interface CreateRoomInput {
  year: number;
  name: string;
  location: string;
  group: RoomGroup;
  teacher: string;
  enrolledStudents?: string[];
}

export function createRoomForYear(
  state: SundaySchoolDomainState,
  input: CreateRoomInput
): SundaySchoolDomainState {
  const newRoom: DomainRoom = {
    id: nextId("room"),
    year: input.year,
    name: input.name.trim(),
    location: input.location.trim(),
    group: input.group,
    teacher: input.teacher.trim(),
    enrolledStudents: [...(input.enrolledStudents ?? [])],
    visitors: 0,
  };

  return {
    ...state,
    rooms: [...state.rooms, newRoom],
  };
}

export function copyRoomsFromPreviousYear(
  state: SundaySchoolDomainState,
  fromYear: number,
  toYear: number
): SundaySchoolDomainState {
  const sourceRooms = state.rooms.filter((r) => r.year === fromYear);
  const copied: DomainRoom[] = sourceRooms.map((r) => ({
    ...r,
    id: nextId("room"),
    year: toYear,
    enrolledStudents: [...r.enrolledStudents],
    present: undefined,
    visitors: 0,
    teacherSwap: false,
  }));

  return {
    ...state,
    rooms: [...state.rooms, ...copied],
  };
}

export function setSundaySchedule(
  state: SundaySchoolDomainState,
  sundayDate: string,
  blocks: SundayScheduleBlock[]
): SundaySchoolDomainState {
  return {
    ...state,
    schedules: {
      ...state.schedules,
      [sundayDate]: blocks,
    },
  };
}

export interface AssignSlotInput {
  sundayDate: string;
  moment: SundayMoment;
  kind: AssignmentKind;
  targetName: string;
  personName: string;
}

export type AssignSlotResult =
  | { ok: true; state: SundaySchoolDomainState }
  | { ok: false; error: string };

export function assignScheduleSlot(
  state: SundaySchoolDomainState,
  input: AssignSlotInput
): AssignSlotResult {
  const normalizedPerson = input.personName.trim().toLowerCase();
  const conflict = state.assignments.find(
    (a) =>
      a.sundayDate === input.sundayDate &&
      a.moment === input.moment &&
      a.personName.trim().toLowerCase() === normalizedPerson
  );

  if (conflict) {
    return {
      ok: false,
      error: `Conflito: ${input.personName} já está escalado(a) em ${input.moment} (${conflict.targetName}) neste domingo.`,
    };
  }

  const newAssignment: ScheduleAssignment = {
    id: nextId("assign"),
    sundayDate: input.sundayDate,
    moment: input.moment,
    kind: input.kind,
    targetName: input.targetName.trim(),
    personName: input.personName.trim(),
  };

  return {
    ok: true,
    state: {
      ...state,
      assignments: [...state.assignments, newAssignment],
    },
  };
}

export function publishSchedule(
  state: SundaySchoolDomainState,
  sundayDate: string
): SundaySchoolDomainState {
  return {
    ...state,
    publishedSundays: {
      ...state.publishedSundays,
      [sundayDate]: true,
    },
  };
}

export interface ConsolidatedAttendanceReport {
  totalPresent: number;
  totalEnrolled: number;
  totalVisitors: number;
  attendancePct: number;
  recordsCount: number;
}

export function consolidateAttendanceReport(
  state: SundaySchoolDomainState
): ConsolidatedAttendanceReport {
  const totalPresent = state.attendanceRecords.reduce((acc, r) => acc + r.present, 0);
  const totalEnrolled = state.attendanceRecords.reduce((acc, r) => acc + r.enrolled, 0);
  const totalVisitors = state.attendanceRecords.reduce((acc, r) => acc + r.visitors, 0);
  const attendancePct = totalEnrolled > 0 ? Math.round((totalPresent / totalEnrolled) * 100) : 0;

  return {
    totalPresent,
    totalEnrolled,
    totalVisitors,
    attendancePct,
    recordsCount: state.attendanceRecords.length,
  };
}

export interface ConsolidatedExceptionsReport {
  total: number;
  swaps: number;
  noClassSundays: number;
}

export function consolidateExceptionsReport(
  state: SundaySchoolDomainState
): ConsolidatedExceptionsReport {
  const swaps = state.exceptions.filter((e) => e.type === "troca").length;
  const noClassSundays = state.exceptions.filter((e) => e.type === "sem_aula").length;

  return {
    total: state.exceptions.length,
    swaps,
    noClassSundays,
  };
}

const STORAGE_KEY = "genova.sundayschool.domain.v1";

export function loadDomainState(): SundaySchoolDomainState {
  if (typeof window === "undefined") {
    return createSeededDomainState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createSeededDomainState();
    return JSON.parse(raw) as SundaySchoolDomainState;
  } catch {
    return createSeededDomainState();
  }
}

export function saveDomainState(state: SundaySchoolDomainState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors in MVP
  }
}
