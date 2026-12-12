"use client";

import { useMemo, useState } from "react";
import {
  getGuardianChildOverview,
  loadDomainState,
  recordChildCheckIn,
  recordChildCheckOut,
  saveDomainState,
  type SundaySchoolDomainState,
} from "@/app/lib/sundayschool-domain";
import { useHydrated } from "@/app/lib/use-hydrated";

const DEFAULT_YEAR = 2026;
const DEFAULT_SUNDAY = "2026-12-14";

export default function GuardianPage() {
  return useHydrated() ? <GuardianContent /> : null;
}

function GuardianContent() {
  const [state, setState] = useState<SundaySchoolDomainState>(() => loadDomainState());
  const [guardianName, setGuardianName] = useState("Mariana Oliveira");
  const [childName, setChildName] = useState("Lucas Oliveira");
  const [sundayDate, setSundayDate] = useState(DEFAULT_SUNDAY);
  const [feedback, setFeedback] = useState<string | null>(null);

  const overview = useMemo(
    () =>
      getGuardianChildOverview(state, {
        guardianName,
        childName,
        year: DEFAULT_YEAR,
        sundayDate,
      }),
    [state, guardianName, childName, sundayDate]
  );

  function handleCheckIn() {
    if (!overview.room) {
      setFeedback("Nenhuma turma infantil encontrada para a criança informada.");
      return;
    }
    const res = recordChildCheckIn(state, {
      sundayDate,
      roomId: overview.room.id,
      childName,
      guardianName,
    });
    if (!res.ok) {
      setFeedback(res.error);
      return;
    }
    saveDomainState(res.state);
    setState(res.state);
    setFeedback(`Check-in registrado para ${res.record.childName}.`);
  }

  function handleCheckOut() {
    const res = recordChildCheckOut(state, {
      sundayDate,
      childName,
      guardianName,
    });
    if (!res.ok) {
      setFeedback(res.error);
      return;
    }
    saveDomainState(res.state);
    setState(res.state);
    setFeedback(`Check-out registrado para ${res.record.childName}.`);
  }

  return (
    <div className="space-y-6 p-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          Visão Responsável Legal
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Acompanhe check-in/check-out no domingo, materiais da turma, link das aulas e frequência da criança.
        </p>
      </header>

      <section className="grid gap-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 md:grid-cols-3">
        <label className="space-y-1 text-sm">
          <span className="font-medium text-slate-700 dark:text-slate-300">Responsável Legal</span>
          <input
            aria-label="Responsável Legal"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            value={guardianName}
            onChange={(e) => setGuardianName(e.target.value)}
          />
        </label>
        <label className="space-y-1 text-sm">
          <span className="font-medium text-slate-700 dark:text-slate-300">Criança Vinculada</span>
          <input
            aria-label="Criança Vinculada"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            value={childName}
            onChange={(e) => setChildName(e.target.value)}
          />
        </label>
        <label className="space-y-1 text-sm">
          <span className="font-medium text-slate-700 dark:text-slate-300">Domingo</span>
          <input
            aria-label="Domingo"
            type="date"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            value={sundayDate}
            onChange={(e) => setSundayDate(e.target.value)}
          />
        </label>
      </section>

      {feedback && (
        <div
          role="status"
          className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300"
        >
          {feedback}
        </div>
      )}

      <section className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Check-in e Check-out Infantil
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Turma: <strong>{overview.room ? overview.room.name : "Não vinculada"}</strong>
          </p>
          <div className="rounded-lg bg-slate-50 p-3 text-sm dark:bg-slate-950">
            {overview.checkin ? (
              <div className="space-y-1">
                <p>
                  Status:{" "}
                  <strong>
                    {overview.checkin.checkedOutAt ? "Check-out concluído" : "Check-in ativo"}
                  </strong>
                </p>
                <p>Entrada: {new Date(overview.checkin.checkedInAt).toLocaleTimeString("pt-BR")}</p>
                {overview.checkin.checkedOutAt && (
                  <p>
                    Saída: {new Date(overview.checkin.checkedOutAt).toLocaleTimeString("pt-BR")}
                  </p>
                )}
              </div>
            ) : (
              <p>Nenhum check-in registrado para este domingo.</p>
            )}
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleCheckIn}
              className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800"
            >
              Registrar Check-in
            </button>
            <button
              type="button"
              onClick={handleCheckOut}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Registrar Check-out
            </button>
          </div>
        </div>

        <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Frequência da Criança
          </h2>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <div className="text-xl font-bold">{overview.attendance.totalClasses}</div>
              <div className="text-xs text-slate-500">Aulas</div>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <div className="text-xl font-bold text-emerald-700">
                {overview.attendance.presentCount}
              </div>
              <div className="text-xs text-slate-500">Presenças</div>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
              <div className="text-xl font-bold">{overview.attendance.attendanceRate}%</div>
              <div className="text-xs text-slate-500">Frequência</div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Materiais da Turma
          </h2>
          {overview.materials.length === 0 ? (
            <p className="text-sm text-slate-500">Nenhum material anexado para esta turma.</p>
          ) : (
            <ul className="space-y-2">
              {overview.materials.map((m) => (
                <li
                  key={m.id}
                  className="flex items-center justify-between rounded-lg border border-slate-100 p-3 text-sm dark:border-slate-800"
                >
                  <div>
                    <div className="font-medium">{m.title}</div>
                    <div className="text-xs text-slate-500">
                      {m.fileName} • {m.sundayDate}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Aulas ao Vivo / Anteriores (YouTube)
          </h2>
          {overview.youtubeLink ? (
            <div className="space-y-2 rounded-lg bg-slate-50 p-4 text-sm dark:bg-slate-950">
              <div className="font-medium">{overview.youtubeLink.title}</div>
              <div className="text-xs text-slate-500">
                {overview.youtubeLink.isLive ? "Ao vivo" : "Aula gravada"} •{" "}
                {overview.youtubeLink.sundayDate}
              </div>
              <a
                href={overview.youtubeLink.url}
                target="_blank"
                rel="noreferrer"
                className="inline-block font-medium text-emerald-700 underline"
              >
                Assistir no YouTube
              </a>
            </div>
          ) : (
            <p className="text-sm text-slate-500">Nenhum link de aula disponível para esta turma.</p>
          )}
        </div>
      </section>
    </div>
  );
}
