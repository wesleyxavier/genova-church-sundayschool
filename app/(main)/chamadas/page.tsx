"use client";

import { useState } from "react";
import { AppLink } from "@/app/lib/navigation";
import { loadDomainState, type SundaySchoolDomainState } from "@/app/lib/sundayschool-domain";

export default function ChamadasPage() {
  const [state, setState] = useState<SundaySchoolDomainState>(() => loadDomainState());
  const [dateFilter, setDateFilter] = useState("");

  const records = dateFilter
    ? state.attendanceRecords.filter((r) => r.sundayDate === dateFilter)
    : state.attendanceRecords;

  return (
    <div className="flex flex-col gap-xl">
      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-lg">
        <div className="flex flex-col gap-xs">
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-ink dark:text-dark-ink">
            Chamadas
          </h1>
          <p className="font-body text-body-md text-light-muted dark:text-dark-muted">
            Listagem e calendário de chamadas realizadas por domingo e sala.
          </p>
        </div>
        <div className="flex items-center gap-sm">
          <input
            type="date"
            aria-label="Filtrar por domingo"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="px-md py-sm rounded bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line text-light-ink dark:text-dark-ink font-body text-body-sm"
          />
          {dateFilter && (
            <button
              type="button"
              onClick={() => setDateFilter("")}
              className="px-md py-sm rounded border border-light-line dark:border-dark-line font-label text-label-sm text-light-ink dark:text-dark-ink"
            >
              Limpar
            </button>
          )}
        </div>
      </header>

      <section className="flex flex-col gap-sm">
        {records.length === 0 ? (
          <p className="font-body text-body-sm text-light-muted dark:text-dark-muted">
            Nenhuma chamada encontrada para o filtro selecionado.
          </p>
        ) : (
          records.map((rec) => (
            <article
              key={rec.id}
              className="bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line rounded p-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-md"
            >
              <div className="flex flex-col gap-xs">
                <span className="font-label text-label-sm text-light-muted dark:text-dark-muted">
                  {rec.sundayDate} · {rec.source}
                </span>
                <h2 className="font-title text-title-md text-light-ink dark:text-dark-ink">
                  {rec.roomName}
                </h2>
                <p className="font-body text-body-sm text-light-muted dark:text-dark-muted">
                  {rec.teacher}
                </p>
              </div>
              <div className="flex items-center gap-md">
                <span className="font-mono text-mono-sm text-light-ink dark:text-dark-ink tabular-nums">
                  {rec.present} / {rec.enrolled} presentes · +{rec.visitors} visitantes
                </span>
                <AppLink
                  href={`/rooms/${rec.roomId}`}
                  className="px-md py-sm rounded bg-light-surface-subtle dark:bg-dark-surface-subtle text-light-ink dark:text-dark-ink font-label text-label-sm"
                >
                  Ver sala
                </AppLink>
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
}
