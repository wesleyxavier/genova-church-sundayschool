export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  cpf: string;
  status: "ativo" | "inativo" | "ausente";
  birthDate: string;
  address: string;
  joinDate: string;
  lastVisit: string;
  avatar?: string;
}

export const members: Member[] = [
  { id: "1", name: "Ana Silva", email: "ana.silva@email.com", phone: "(11) 99999-0001", cpf: "123.456.789-01", status: "ativo", birthDate: "1985-03-15", address: "Rua das Flores, 123", joinDate: "2020-01-05", lastVisit: "2026-12-03" },
  { id: "2", name: "Antônio Oliveira", email: "antonio.oliveira@email.com", phone: "(11) 99999-0002", cpf: "123.456.789-02", status: "ativo", birthDate: "1978-07-22", address: "Av. Brasil, 456", joinDate: "2019-06-10", lastVisit: "2026-12-03" },
  { id: "3", name: "Beatriz Santos", email: "beatriz.santos@email.com", phone: "(11) 99999-0003", cpf: "123.456.789-03", status: "ativo", birthDate: "1992-11-30", address: "Rua A, 789", joinDate: "2021-03-14", lastVisit: "2026-12-02" },
  { id: "4", name: "Carlos Almeida", email: "carlos.almeida@email.com", phone: "(11) 99999-0004", cpf: "123.456.789-04", status: "inativo", birthDate: "1980-05-18", address: "Rua B, 321", joinDate: "2018-09-20", lastVisit: "2026-10-15" },
  { id: "5", name: "Cláudia Ferreira", email: "claudia.ferreira@email.com", phone: "(11) 99999-0005", cpf: "123.456.789-05", status: "ativo", birthDate: "1995-01-25", address: "Rua C, 654", joinDate: "2022-01-09", lastVisit: "2026-12-03" },
  { id: "6", name: "Daniel Costa", email: "daniel.costa@email.com", phone: "(11) 99999-0006", cpf: "123.456.789-06", status: "ausente", birthDate: "1988-09-12", address: "Rua D, 987", joinDate: "2020-07-01", lastVisit: "2026-09-20" },
  { id: "7", name: "Débora Lima", email: "debora.lima@email.com", phone: "(11) 99999-0007", cpf: "123.456.789-07", status: "ativo", birthDate: "1990-04-08", address: "Rua E, 147", joinDate: "2021-11-28", lastVisit: "2026-12-03" },
  { id: "8", name: "Eduardo Rocha", email: "eduardo.rocha@email.com", phone: "(11) 99999-0008", cpf: "123.456.789-08", status: "ativo", birthDate: "1983-12-03", address: "Rua F, 258", joinDate: "2019-02-15", lastVisit: "2026-12-01" },
  { id: "9", name: "Fernanda Souza", email: "fernanda.souza@email.com", phone: "(11) 99999-0009", cpf: "123.456.789-09", status: "inativo", birthDate: "1997-06-17", address: "Rua G, 369", joinDate: "2023-04-22", lastVisit: "2026-08-10" },
  { id: "10", name: "Gabriel Pereira", email: "gabriel.pereira@email.com", phone: "(11) 99999-0010", cpf: "123.456.789-10", status: "ativo", birthDate: "1986-02-28", address: "Rua H, 741", joinDate: "2020-05-30", lastVisit: "2026-12-03" },
  { id: "11", name: "Heloísa Martins", email: "heloisa.martins@email.com", phone: "(11) 99999-0011", cpf: "123.456.789-11", status: "ativo", birthDate: "1993-08-05", address: "Rua I, 852", joinDate: "2021-08-14", lastVisit: "2026-12-02" },
  { id: "12", name: "Igor Nascimento", email: "igor.nascimento@email.com", phone: "(11) 99999-0012", cpf: "123.456.789-12", status: "ausente", birthDate: "1981-10-20", address: "Rua J, 963", joinDate: "2019-12-01", lastVisit: "2026-07-15" },
  { id: "13", name: "Isabela Rodrigues", email: "isabela.rodrigues@email.com", phone: "(11) 99999-0013", cpf: "123.456.789-13", status: "ativo", birthDate: "1996-03-11", address: "Rua K, 159", joinDate: "2022-06-18", lastVisit: "2026-12-03" },
  { id: "14", name: "João Cardoso", email: "joao.cardoso@email.com", phone: "(11) 99999-0014", cpf: "123.456.789-14", status: "ativo", birthDate: "1975-07-09", address: "Rua L, 357", joinDate: "2017-03-25", lastVisit: "2026-12-03" },
  { id: "15", name: "Juliana Moreira", email: "juliana.moreira@email.com", phone: "(11) 99999-0015", cpf: "123.456.789-15", status: "inativo", birthDate: "1991-11-14", address: "Rua M, 486", joinDate: "2020-10-08", lastVisit: "2026-09-01" },
  { id: "16", name: "Kevin Araújo", email: "kevin.araujo@email.com", phone: "(11) 99999-0016", cpf: "123.456.789-16", status: "ativo", birthDate: "1999-01-02", address: "Rua N, 597", joinDate: "2023-01-15", lastVisit: "2026-12-03" },
  { id: "17", name: "Luciana Pinto", email: "luciana.pinto@email.com", phone: "(11) 99999-0017", cpf: "123.456.789-17", status: "ativo", birthDate: "1987-05-27", address: "Rua O, 618", joinDate: "2019-08-20", lastVisit: "2026-12-01" },
  { id: "18", name: "Marcos Vieira", email: "marcos.vieira@email.com", phone: "(11) 99999-0018", cpf: "123.456.789-18", status: "ausente", birthDate: "1984-09-06", address: "Rua P, 729", joinDate: "2018-05-12", lastVisit: "2026-06-20" },
  { id: "19", name: "Natália Correia", email: "natalia.correia@email.com", phone: "(11) 99999-0019", cpf: "123.456.789-19", status: "ativo", birthDate: "1994-12-19", address: "Rua Q, 830", joinDate: "2021-02-28", lastVisit: "2026-12-03" },
  { id: "20", name: "Otávio Ribeiro", email: "otavio.ribeiro@email.com", phone: "(11) 99999-0020", cpf: "123.456.789-20", status: "ativo", birthDate: "1982-04-13", address: "Rua R, 941", joinDate: "2020-04-05", lastVisit: "2026-12-02" },
  { id: "21", name: "Patrícia Gomes", email: "patricia.gomes@email.com", phone: "(11) 99999-0021", cpf: "123.456.789-21", status: "inativo", birthDate: "1989-08-31", address: "Rua S, 152", joinDate: "2019-11-10", lastVisit: "2026-08-25" },
  { id: "22", name: "Rafael Mendes", email: "rafael.mendes@email.com", phone: "(11) 99999-0022", cpf: "123.456.789-22", status: "ativo", birthDate: "1998-02-16", address: "Rua T, 263", joinDate: "2022-09-01", lastVisit: "2026-12-03" },
  { id: "23", name: "Renata Dias", email: "renata.dias@email.com", phone: "(11) 99999-0023", cpf: "123.456.789-23", status: "ativo", birthDate: "1976-06-24", address: "Rua U, 374", joinDate: "2017-07-18", lastVisit: "2026-12-03" },
  { id: "24", name: "Samuel Torres", email: "samuel.torres@email.com", phone: "(11) 99999-0024", cpf: "123.456.789-24", status: "ausente", birthDate: "1991-10-07", address: "Rua V, 485", joinDate: "2021-05-22", lastVisit: "2026-05-10" },
  { id: "25", name: "Tatiana Nunes", email: "tatiana.nunes@email.com", phone: "(11) 99999-0025", cpf: "123.456.789-25", status: "ativo", birthDate: "1993-03-29", address: "Rua W, 596", joinDate: "2022-03-06", lastVisit: "2026-12-01" },
  { id: "26", name: "Ulisses Barros", email: "ulisses.barros@email.com", phone: "(11) 99999-0026", cpf: "123.456.789-26", status: "ativo", birthDate: "1980-07-15", address: "Rua X, 607", joinDate: "2018-11-28", lastVisit: "2026-12-03" },
  { id: "27", name: "Vanessa Campos", email: "vanessa.campos@email.com", phone: "(11) 99999-0027", cpf: "123.456.789-27", status: "inativo", birthDate: "1996-11-03", address: "Rua Y, 718", joinDate: "2023-02-14", lastVisit: "2026-07-30" },
  { id: "28", name: "Wagner Lopes", email: "wagner.lopes@email.com", phone: "(11) 99999-0028", cpf: "123.456.789-28", status: "ativo", birthDate: "1985-01-21", address: "Rua Z, 829", joinDate: "2020-08-10", lastVisit: "2026-12-02" },
  { id: "29", name: "Xavier Freitas", email: "xavier.freitas@email.com", phone: "(11) 99999-0029", cpf: "123.456.789-29", status: "ativo", birthDate: "1992-05-08", address: "Rua AA, 930", joinDate: "2021-10-05", lastVisit: "2026-12-03" },
  { id: "30", name: "Yasmin Duarte", email: "yasmin.duarte@email.com", phone: "(11) 99999-0030", cpf: "123.456.789-30", status: "ausente", birthDate: "1997-09-26", address: "Rua BB, 141", joinDate: "2022-12-20", lastVisit: "2026-04-15" },
  { id: "31", name: "Zilda Machado", email: "zilda.machado@email.com", phone: "(11) 99999-0031", cpf: "123.456.789-31", status: "ativo", birthDate: "1979-12-10", address: "Rua CC, 252", joinDate: "2018-04-01", lastVisit: "2026-12-03" },
];

// ===== EBD — dados de exemplo (mock) alinhados ao design de referência =====

export type RoomGroup = "adultos" | "infantil";

export interface Room {
  id: string;
  /** Local físico (ex.: "Salão Principal", "Sala 2") */
  location: string;
  name: string;
  group: RoomGroup;
  teacher: string;
  enrolled: number;
  /** Presentes no domingo corrente; ausente quando a chamada ainda não foi feita */
  present?: number;
  visitors: number;
  /** Professor da escala foi trocado para a próxima aula */
  teacherSwap?: boolean;
}

export const NEXT_CLASS = { short: "14/12", long: "14 de dezembro", time: "09h00" } as const;

export const groupLabels: Record<RoomGroup, string> = {
  adultos: "Adultos & Jovens",
  infantil: "Infantil",
};

export const rooms: Room[] = [
  { id: "1", location: "Salão Principal", name: "Adultos — Romanos", group: "adultos", teacher: "Prof. Rev. Marcos Lima", enrolled: 68, present: 54, visitors: 2 },
  { id: "2", location: "Sala 2", name: "Casais — Família Cristã", group: "adultos", teacher: "Prof. Daniel & Camila Costa", enrolled: 32, present: 28, visitors: 1 },
  { id: "3", location: "Sala 3", name: "Jovens — Cosmovisão", group: "adultos", teacher: "Prof. Bruno Mendes", enrolled: 26, visitors: 0, teacherSwap: true },
  { id: "4", location: "Sala 4", name: "Adolescentes — Fundamentos", group: "adultos", teacher: "Prof. Fernanda Martins", enrolled: 22, present: 18, visitors: 1 },
  { id: "5", location: "Espaço Kids A", name: "Infantil 1 (3 a 5 anos)", group: "infantil", teacher: "Prof. Adriana Barbosa", enrolled: 18, present: 12, visitors: 1 },
  { id: "6", location: "Espaço Kids B", name: "Infantil 2 (6 a 9 anos)", group: "infantil", teacher: "Prof. Ana Clara Souza", enrolled: 20, present: 16, visitors: 2 },
];

export interface SummaryStats {
  present: number;
  enrolled: number;
  attendancePct: number;
  visitors: number;
  roomsConfirmed: number;
  teachersCovered: number;
  swaps: number;
  currentDateLabel: string;
  quarter: string;
}

export const summaryStats: SummaryStats = {
  present: 148,
  enrolled: 186,
  attendancePct: 79,
  visitors: 6,
  roomsConfirmed: 6,
  teachersCovered: 6,
  swaps: 1,
  currentDateLabel: "Domingo, 07 de dezembro · 09h00",
  quarter: "Out–Dez 2026",
};

export interface CallHistoryEntry {
  /** dd/mm */
  short: string;
  label: string;
  teacher: string;
  source: "Importada via CSV" | "Foto escaneada (IA)" | "Chamada pelo celular";
  present: number;
  enrolled: number;
  visitors: number;
  latest?: boolean;
}

export interface Student {
  id: string;
  name: string;
  attendancePct: number;
}

export interface RoomDetail {
  room: Room;
  averagePct: number;
  history: CallHistoryEntry[];
  students: Student[];
}

const sampleStudents: Student[] = [
  { id: "1", name: "Adriana Barbosa", attendancePct: 92 },
  { id: "2", name: "Ana Clara Souza", attendancePct: 85 },
  { id: "3", name: "Camila Santos Lima", attendancePct: 88 },
  { id: "4", name: "Daniel Ribeiro Costa", attendancePct: 78 },
  { id: "5", name: "Fernanda Gomes Martins", attendancePct: 95 },
  { id: "6", name: "João Pedro Silva", attendancePct: 81 },
];

function buildHistory(room: Room): CallHistoryEntry[] {
  const base = room.present ?? Math.round(room.enrolled * 0.78);
  const teacher = room.teacher;
  return [
    { short: "07/12", label: "Domingo · 07 de dezembro", teacher, source: "Importada via CSV", present: base, enrolled: room.enrolled, visitors: room.visitors, latest: true },
    { short: "30/11", label: "Domingo · 30 de novembro", teacher, source: "Foto escaneada (IA)", present: Math.max(base - 3, 0), enrolled: room.enrolled, visitors: 0 },
    { short: "23/11", label: "Domingo · 23 de novembro", teacher, source: "Foto escaneada (IA)", present: Math.min(base + 2, room.enrolled), enrolled: room.enrolled, visitors: 0 },
  ];
}

export function getRoomDetail(id: string): RoomDetail | undefined {
  const room = rooms.find((r) => r.id === id);
  if (!room) return undefined;
  const history = buildHistory(room);
  const average = Math.round(
    (history.reduce((acc, h) => acc + h.present / h.enrolled, 0) / history.length) * 100,
  );
  return { room, averagePct: average, history, students: sampleStudents };
}

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  return (parts.length >= 2 ? parts[0][0] + parts[parts.length - 1][0] : parts[0].slice(0, 2)).toUpperCase();
}
