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
  presentStudents?: string[];
}

export interface DomainException {
  id: string;
  sundayDate: string;
  type: ExceptionType;
  description: string;
}

export type PersonKind = "membro" | "nao_membro";

export interface PersonRecord {
  id: string;
  name: string;
  kind: PersonKind;
  phone?: string;
  roomId?: string;
}

export interface LessonMaterial {
  id: string;
  roomId: string;
  sundayDate: string;
  title: string;
  fileName: string;
  attachedBy: string;
  attachedAt: string;
}

export interface YoutubeLessonLink {
  roomId: string;
  sundayDate: string;
  url: string;
  title: string;
  isLive: boolean;
}

export interface SundaySchoolDomainState {
  rooms: DomainRoom[];
  schedules: Record<string, SundayScheduleBlock[]>;
  assignments: ScheduleAssignment[];
  publishedSundays: Record<string, boolean>;
  attendanceRecords: AttendanceRecord[];
  exceptions: DomainException[];
  people: PersonRecord[];
  materials: LessonMaterial[];
  youtubeLinks?: Record<string, YoutubeLessonLink>;
  childCheckins?: ChildCheckinRecord[];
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
    people: overrides?.people ?? [],
    materials: overrides?.materials ?? [],
    youtubeLinks: overrides?.youtubeLinks ?? {},
    childCheckins: overrides?.childCheckins ?? [],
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
    const parsed = JSON.parse(raw) as Partial<SundaySchoolDomainState>;
    return {
      ...createSeededDomainState(),
      ...parsed,
      people: parsed.people ?? [],
      materials: parsed.materials ?? [],
    };
  } catch {
    return createSeededDomainState();
  }
}

export type SwapActorRole = "professor" | "admin";

export interface SwapScheduleInput {
  assignmentId: string;
  newPersonName: string;
  actorRole: SwapActorRole;
  now?: Date;
}

export function swapScheduleAssignment(
  state: SundaySchoolDomainState,
  input: SwapScheduleInput
): AssignSlotResult {
  const assignment = state.assignments.find((a) => a.id === input.assignmentId);
  if (!assignment) {
    return { ok: false, error: "Escala não encontrada." };
  }

  const trimmedNewPerson = input.newPersonName.trim();
  if (!trimmedNewPerson) {
    return { ok: false, error: "Informe o nome do professor substituto." };
  }

  const normalizedNew = trimmedNewPerson.toLowerCase();
  const conflict = state.assignments.find(
    (a) =>
      a.id !== assignment.id &&
      a.sundayDate === assignment.sundayDate &&
      a.moment === assignment.moment &&
      a.personName.trim().toLowerCase() === normalizedNew
  );
  if (conflict) {
    return {
      ok: false,
      error: `Conflito: ${trimmedNewPerson} já está escalado(a) em ${assignment.moment} (${conflict.targetName}) neste domingo.`,
    };
  }

  const blocks = state.schedules[assignment.sundayDate] ?? DEFAULT_SUNDAY_SCHEDULE;
  const block = blocks.find((b) => b.moment === assignment.moment);
  if (block && input.actorRole === "professor") {
    const startMs = new Date(`${assignment.sundayDate}T${block.startTime}:00`).getTime();
    const nowMs = (input.now ?? new Date()).getTime();
    if (startMs - nowMs < 60_000) {
      return {
        ok: false,
        error:
          "Troca bloqueada: professor só pode trocar até 1 minuto antes do início do momento. Solicite ao administrador.",
      };
    }
  }

  const oldPerson = assignment.personName;
  const updatedAssignments = state.assignments.map((a) =>
    a.id === assignment.id ? { ...a, personName: trimmedNewPerson } : a
  );

  const exception: DomainException = {
    id: nextId("exc"),
    sundayDate: assignment.sundayDate,
    type: "troca",
    description: `${oldPerson} trocado(a) por ${trimmedNewPerson} em ${assignment.targetName} (${assignment.moment})`,
  };

  return {
    ok: true,
    state: {
      ...state,
      assignments: updatedAssignments,
      exceptions: [...state.exceptions, exception],
    },
  };
}

export interface RecordRoomAttendanceInput {
  sundayDate: string;
  roomId: string;
  presentStudents: string[];
  visitors: number;
  source?: AttendanceSource;
}

export function recordRoomAttendance(
  state: SundaySchoolDomainState,
  input: RecordRoomAttendanceInput
): AssignSlotResult {
  const room = state.rooms.find((r) => r.id === input.roomId);
  if (!room) {
    return { ok: false, error: "Sala não encontrada." };
  }

  const presentCount = input.presentStudents.length;
  const visitorsCount = Math.max(0, input.visitors);

  const updatedRooms = state.rooms.map((r) =>
    r.id === room.id
      ? {
          ...r,
          present: presentCount,
          visitors: visitorsCount,
        }
      : r
  );

  const newRecord: AttendanceRecord = {
    id: nextId("att"),
    sundayDate: input.sundayDate,
    roomId: room.id,
    roomName: room.name,
    teacher: room.teacher,
    present: presentCount,
    enrolled: room.enrolledStudents.length,
    visitors: visitorsCount,
    source: input.source ?? "Chamada pelo celular",
    presentStudents: [...input.presentStudents],
  };

  const existingIndex = state.attendanceRecords.findIndex(
    (r) => r.sundayDate === input.sundayDate && r.roomId === room.id
  );
  const updatedRecords =
    existingIndex >= 0
      ? state.attendanceRecords.map((r, idx) => (idx === existingIndex ? newRecord : r))
      : [...state.attendanceRecords, newRecord];

  return {
    ok: true,
    state: {
      ...state,
      rooms: updatedRooms,
      attendanceRecords: updatedRecords,
    },
  };
}

export interface RegisterPersonInput {
  name: string;
  kind: PersonKind;
  phone?: string;
  roomId?: string;
}

export type RegisterPersonResult =
  | { ok: true; state: SundaySchoolDomainState; person: PersonRecord }
  | { ok: false; error: string };

export function registerPerson(
  state: SundaySchoolDomainState,
  input: RegisterPersonInput
): RegisterPersonResult {
  const trimmedName = input.name.trim();
  if (!trimmedName) {
    return { ok: false, error: "Nome é obrigatório." };
  }

  const person: PersonRecord = {
    id: nextId("person"),
    name: trimmedName,
    kind: input.kind,
    phone: input.phone?.trim() || undefined,
    roomId: input.roomId,
  };

  let updatedRooms = state.rooms;
  if (input.roomId) {
    updatedRooms = state.rooms.map((r) => {
      if (r.id !== input.roomId) return r;
      if (input.kind === "membro") {
        const already = r.enrolledStudents.some(
          (s) => s.trim().toLowerCase() === trimmedName.toLowerCase()
        );
        return already ? r : { ...r, enrolledStudents: [...r.enrolledStudents, trimmedName] };
      }
      return { ...r, visitors: r.visitors + 1 };
    });
  }

  return {
    ok: true,
    person,
    state: {
      ...state,
      people: [...state.people, person],
      rooms: updatedRooms,
    },
  };
}

export interface AttachLessonMaterialInput {
  roomId: string;
  sundayDate: string;
  title: string;
  fileName: string;
  attachedBy: string;
}

export type AttachLessonMaterialResult =
  | { ok: true; state: SundaySchoolDomainState; material: LessonMaterial }
  | { ok: false; error: string };

export function attachLessonMaterial(
  state: SundaySchoolDomainState,
  input: AttachLessonMaterialInput
): AttachLessonMaterialResult {
  const title = input.title.trim();
  const fileName = input.fileName.trim();
  if (!title || !fileName) {
    return { ok: false, error: "Informe o título e o arquivo do material." };
  }

  const material: LessonMaterial = {
    id: nextId("mat"),
    roomId: input.roomId,
    sundayDate: input.sundayDate,
    title,
    fileName,
    attachedBy: input.attachedBy.trim(),
    attachedAt: new Date().toISOString(),
  };

  return {
    ok: true,
    material,
    state: {
      ...state,
      materials: [...state.materials, material],
    },
  };
}

export function saveDomainState(state: SundaySchoolDomainState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors in MVP
  }
}

export function getStudentEnrolledRoom(
  state: SundaySchoolDomainState,
  studentName: string,
  year: number
): DomainRoom | null {
  const normalized = studentName.trim().toLowerCase();
  if (!normalized) return null;
  return (
    state.rooms.find(
      (r) =>
        r.year === year &&
        r.enrolledStudents.some((s) => s.trim().toLowerCase() === normalized)
    ) ?? null
  );
}

export function listStudentRoomMaterials(
  state: SundaySchoolDomainState,
  roomId: string
): LessonMaterial[] {
  return state.materials
    .filter((m) => m.roomId === roomId)
    .sort((a, b) => b.sundayDate.localeCompare(a.sundayDate));
}

export function setRoomYoutubeLink(
  state: SundaySchoolDomainState,
  input: YoutubeLessonLink
): SundaySchoolDomainState {
  return {
    ...state,
    youtubeLinks: {
      ...(state.youtubeLinks ?? {}),
      [input.roomId]: { ...input },
    },
  };
}

export function getRoomYoutubeLink(
  state: SundaySchoolDomainState,
  roomId: string
): YoutubeLessonLink | null {
  return state.youtubeLinks?.[roomId] ?? null;
}

export interface StudentAttendanceSummary {
  totalClasses: number;
  presentCount: number;
  absentCount: number;
  attendanceRate: number;
}

export function calculateStudentAttendanceSummary(
  state: SundaySchoolDomainState,
  studentName: string,
  roomId: string
): StudentAttendanceSummary {
  const normalized = studentName.trim().toLowerCase();
  const roomRecords = state.attendanceRecords.filter((r) => r.roomId === roomId);
  const totalClasses = roomRecords.length;
  if (totalClasses === 0 || !normalized) {
    return {
      totalClasses: 0,
      presentCount: 0,
      absentCount: 0,
      attendanceRate: 0,
    };
  }

  const presentCount = roomRecords.filter((r) =>
    (r.presentStudents ?? []).some((s) => s.trim().toLowerCase() === normalized)
  ).length;
  const absentCount = totalClasses - presentCount;
  const attendanceRate = Math.round((presentCount / totalClasses) * 100);

  return {
    totalClasses,
    presentCount,
    absentCount,
    attendanceRate,
  };
}

export interface ChildCheckinRecord {
  id: string;
  sundayDate: string;
  roomId: string;
  childName: string;
  guardianName: string;
  checkedInAt: string;
  checkedOutAt?: string;
}

export interface RecordChildCheckInInput {
  sundayDate: string;
  roomId: string;
  childName: string;
  guardianName: string;
  now?: Date;
}

export type ChildCheckinResult =
  | { ok: true; record: ChildCheckinRecord; state: SundaySchoolDomainState }
  | { ok: false; error: string };

export function recordChildCheckIn(
  state: SundaySchoolDomainState,
  input: RecordChildCheckInInput
): ChildCheckinResult {
  const childName = input.childName.trim();
  const guardianName = input.guardianName.trim();
  if (!childName || !guardianName) {
    return { ok: false, error: "Informe o nome da criança e do responsável." };
  }

  const existing = (state.childCheckins ?? []).find(
    (c) =>
      c.sundayDate === input.sundayDate &&
      c.childName.trim().toLowerCase() === childName.toLowerCase() &&
      !c.checkedOutAt
  );
  if (existing) {
    return { ok: false, error: "A criança já possui check-in ativo neste domingo." };
  }

  const record: ChildCheckinRecord = {
    id: nextId("checkin"),
    sundayDate: input.sundayDate,
    roomId: input.roomId,
    childName,
    guardianName,
    checkedInAt: (input.now ?? new Date()).toISOString(),
  };

  return {
    ok: true,
    record,
    state: {
      ...state,
      childCheckins: [...(state.childCheckins ?? []), record],
    },
  };
}

export interface RecordChildCheckOutInput {
  sundayDate: string;
  childName: string;
  guardianName: string;
  now?: Date;
}

export function recordChildCheckOut(
  state: SundaySchoolDomainState,
  input: RecordChildCheckOutInput
): ChildCheckinResult {
  const childName = input.childName.trim().toLowerCase();
  const list = state.childCheckins ?? [];
  const idx = list.findIndex(
    (c) =>
      c.sundayDate === input.sundayDate &&
      c.childName.trim().toLowerCase() === childName &&
      !c.checkedOutAt
  );

  if (idx === -1) {
    return { ok: false, error: "Nenhum check-in ativo encontrado para esta criança neste domingo." };
  }

  const updated: ChildCheckinRecord = {
    ...list[idx],
    checkedOutAt: (input.now ?? new Date()).toISOString(),
  };

  const nextList = [...list];
  nextList[idx] = updated;

  return {
    ok: true,
    record: updated,
    state: {
      ...state,
      childCheckins: nextList,
    },
  };
}

export function getChildCheckinForSunday(
  state: SundaySchoolDomainState,
  childName: string,
  sundayDate: string
): ChildCheckinRecord | null {
  const normalized = childName.trim().toLowerCase();
  if (!normalized) return null;
  const matches = (state.childCheckins ?? []).filter(
    (c) => c.sundayDate === sundayDate && c.childName.trim().toLowerCase() === normalized
  );
  return matches.length > 0 ? matches[matches.length - 1] : null;
}

export interface GuardianChildOverview {
  childName: string;
  guardianName: string;
  room: DomainRoom | null;
  checkin: ChildCheckinRecord | null;
  materials: LessonMaterial[];
  youtubeLink: YoutubeLessonLink | null;
  attendance: StudentAttendanceSummary;
}

export function getGuardianChildOverview(
  state: SundaySchoolDomainState,
  input: { guardianName: string; childName: string; year: number; sundayDate: string }
): GuardianChildOverview {
  const room = getStudentEnrolledRoom(state, input.childName, input.year);
  const checkin = getChildCheckinForSunday(state, input.childName, input.sundayDate);
  const materials = room ? listStudentRoomMaterials(state, room.id) : [];
  const youtubeLink = room ? getRoomYoutubeLink(state, room.id) : null;
  const attendance = room
    ? calculateStudentAttendanceSummary(state, input.childName, room.id)
    : { totalClasses: 0, presentCount: 0, absentCount: 0, attendanceRate: 0 };

  return {
    childName: input.childName.trim(),
    guardianName: input.guardianName.trim(),
    room,
    checkin,
    materials,
    youtubeLink,
    attendance,
  };
}
