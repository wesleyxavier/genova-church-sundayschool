"use client";

import { useMemo, useState } from "react";
import { AppLink } from "../../lib/navigation";
import {
  calculateStudentAttendanceSummary,
  getRoomYoutubeLink,
  getStudentEnrolledRoom,
  listStudentRoomMaterials,
  loadDomainState,
  type LessonMaterial,
  type SundaySchoolDomainState,
} from "../../lib/sundayschool-domain";
import { useHydrated } from "../../lib/use-hydrated";

export default function AlunoPage() {
  return useHydrated() ? <AlunoContent /> : null;
}

function firstEnrolledStudent(state: SundaySchoolDomainState): string {
  const room = state.rooms.find((r) => r.year === 2026 && r.enrolledStudents.length > 0);
  return room?.enrolledStudents[0] ?? "";
}

function AlunoContent() {
  const [domainState] = useState<SundaySchoolDomainState>(() => loadDomainState());
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [selectedStudent, setSelectedStudent] = useState<string>(() => firstEnrolledStudent(domainState));
  const [openedMaterial, setOpenedMaterial] = useState<LessonMaterial | null>(null);

  const allStudents = useMemo(() => {
    if (!domainState) return [];
    const set = new Set<string>();
    for (const room of domainState.rooms) {
      if (room.year === selectedYear) {
        for (const student of room.enrolledStudents) {
          set.add(student);
        }
      }
    }
    return Array.from(set);
  }, [domainState, selectedYear]);

  const enrolledRoom = useMemo(() => {
    if (!domainState || !selectedStudent) return null;
    return getStudentEnrolledRoom(domainState, selectedStudent, selectedYear);
  }, [domainState, selectedStudent, selectedYear]);

  const materials = useMemo(() => {
    if (!domainState || !enrolledRoom) return [];
    return listStudentRoomMaterials(domainState, enrolledRoom.id);
  }, [domainState, enrolledRoom]);

  const youtubeLink = useMemo(() => {
    if (!domainState || !enrolledRoom) return null;
    return getRoomYoutubeLink(domainState, enrolledRoom.id);
  }, [domainState, enrolledRoom]);

  const attendanceSummary = useMemo(() => {
    if (!domainState || !enrolledRoom || !selectedStudent) {
      return { totalClasses: 0, presentCount: 0, absentCount: 0, attendanceRate: 0 };
    }
    return calculateStudentAttendanceSummary(domainState, selectedStudent, enrolledRoom.id);
  }, [domainState, enrolledRoom, selectedStudent]);

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Visão do Aluno</h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Consulte sua turma matriculada, materiais publicados, aula no YouTube e sua frequência.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
            Ano
            <select
              aria-label="Ano letivo"
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="ml-2 rounded-[14px] border border-slate-300 bg-white px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900"
            >
              <option value={2026}>2026</option>
              <option value={2027}>2027</option>
            </select>
          </label>

          <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
            Aluno
            <select
              aria-label="Selecionar aluno"
              value={selectedStudent}
              onChange={(e) => {
                setSelectedStudent(e.target.value);
                setOpenedMaterial(null);
              }}
              className="ml-2 rounded-[14px] border border-slate-300 bg-white px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900"
            >
              {allStudents.length === 0 ? (
                <option value="">Nenhum aluno matriculado</option>
              ) : (
                allStudents.map((student) => (
                  <option key={student} value={student}>
                    {student}
                  </option>
                ))
              )}
            </select>
          </label>
        </div>
      </header>

      {!enrolledRoom ? (
        <section className="rounded-[14px] border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          Nenhuma turma encontrada para este aluno no ano selecionado.
        </section>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          <section
            aria-label="Turma matriculada"
            className="rounded-[14px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Minha Turma ({selectedYear})
            </h2>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500 dark:text-slate-400">Turma</dt>
                <dd className="font-medium text-slate-900 dark:text-white">{enrolledRoom.name}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500 dark:text-slate-400">Local</dt>
                <dd className="font-medium text-slate-900 dark:text-white">
                  {enrolledRoom.location}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500 dark:text-slate-400">Professor(a)</dt>
                <dd className="font-medium text-slate-900 dark:text-white">
                  {enrolledRoom.teacher}
                </dd>
              </div>
            </dl>
          </section>

          <section
            aria-label="Minha frequência"
            className="rounded-[14px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                Minha Frequência
              </h2>
              <AppLink
                href="/relatorios"
                className="text-sm font-medium text-[#103f35] underline dark:text-[#c99524]"
              >
                Ver relatórios
              </AppLink>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-[14px] bg-slate-50 p-3 dark:bg-slate-800">
                <div className="text-xs text-slate-500 dark:text-slate-400">Aulas</div>
                <div className="text-xl font-bold text-slate-900 dark:text-white">
                  {attendanceSummary.totalClasses}
                </div>
              </div>
              <div className="rounded-[14px] bg-slate-50 p-3 dark:bg-slate-800">
                <div className="text-xs text-slate-500 dark:text-slate-400">Presenças</div>
                <div className="text-xl font-bold text-emerald-700 dark:text-emerald-400">
                  {attendanceSummary.presentCount}
                </div>
              </div>
              <div className="rounded-[14px] bg-slate-50 p-3 dark:bg-slate-800">
                <div className="text-xs text-slate-500 dark:text-slate-400">Frequência</div>
                <div className="text-xl font-bold text-slate-900 dark:text-white">
                  {attendanceSummary.attendanceRate}%
                </div>
              </div>
            </div>
          </section>

          <section
            aria-label="Aula no YouTube"
            className="rounded-[14px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Aula ao Vivo / Anterior (YouTube)
            </h2>
            {youtubeLink ? (
              <div className="mt-3 space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      youtubeLink.isLive
                        ? "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300"
                        : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    {youtubeLink.isLive ? "Ao vivo" : "Aula anterior"}
                  </span>
                  <span className="font-medium text-slate-900 dark:text-white">
                    {youtubeLink.title}
                  </span>
                </div>
                <a
                  href={youtubeLink.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-[14px] bg-[#103f35] px-4 py-2 text-sm font-medium text-white hover:opacity-90"
                >
                  Assistir no YouTube
                </a>
              </div>
            ) : (
              <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                Nenhum link de transmissão publicado para esta turma no momento.
              </p>
            )}
          </section>

          <section
            aria-label="Materiais da aula"
            className="rounded-[14px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Materiais Publicados
            </h2>
            {materials.length === 0 ? (
              <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                Nenhum material publicado para esta turma ainda.
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {materials.map((mat) => (
                  <li
                    key={mat.id}
                    className="flex items-center justify-between rounded-[14px] border border-slate-200 px-3 py-2 text-sm dark:border-slate-700"
                  >
                    <div>
                      <div className="font-medium text-slate-900 dark:text-white">{mat.title}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {mat.sundayDate} • {mat.fileName}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpenedMaterial(mat)}
                      className="rounded-[14px] border border-[#103f35] px-3 py-1 text-xs font-medium text-[#103f35] hover:bg-[#103f35] hover:text-white dark:border-[#c99524] dark:text-[#c99524]"
                    >
                      Abrir material
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {openedMaterial && (
              <div
                role="region"
                aria-label="Visualização do material"
                className="mt-4 rounded-[14px] bg-slate-50 p-3 text-sm dark:bg-slate-800"
              >
                <div className="font-semibold text-slate-900 dark:text-white">
                  {openedMaterial.title}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300">
                  Arquivo: {openedMaterial.fileName} • Publicado por {openedMaterial.attachedBy}
                </div>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
