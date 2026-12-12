"use client";

import { useState } from "react";
import {
  consolidateAttendanceReport,
  consolidateExceptionsReport,
  loadDomainState,
  type SundaySchoolDomainState,
} from "@/app/lib/sundayschool-domain";

type ReportTab = "presenca" | "frequencia" | "visitantes" | "escala" | "excecoes";

const TABS: { key: ReportTab; label: string }[] = [
  { key: "presenca", label: "Presença" },
  { key: "frequencia", label: "Frequência" },
  { key: "visitantes", label: "Visitantes" },
  { key: "escala", label: "Escala" },
  { key: "excecoes", label: "Exceções" },
];

export default function RelatoriosPage() {
  const [state, setState] = useState<SundaySchoolDomainState>(() => loadDomainState());
  const [activeTab, setActiveTab] = useState<ReportTab>("presenca");

  const attendanceSummary = consolidateAttendanceReport(state);
  const exceptionsSummary = consolidateExceptionsReport(state);

  return (
    <div className="flex flex-col gap-xl">
      <header className="flex flex-col gap-xs">
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-ink dark:text-dark-ink">
          Relatórios
        </h1>
        <p className="font-body text-body-md text-light-muted dark:text-dark-muted">
          Consolidação de presença, frequência, visitantes, escala e exceções da EBD.
        </p>
      </header>

      <nav className="flex flex-wrap gap-sm" aria-label="Abas de relatórios">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={`px-md py-sm rounded-full font-label text-label-sm transition-colors ${
              activeTab === tab.key
                ? "bg-light-green dark:bg-dark-green text-light-on-green dark:text-dark-on-green"
                : "bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line text-light-ink dark:text-dark-ink"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <section className="bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line rounded p-lg flex flex-col gap-md">
        {activeTab === "presenca" && (
          <>
            <h2 className="font-title text-title-md text-light-ink dark:text-dark-ink">Resumo de Presença</h2>
            <p className="font-mono text-mono-md text-light-ink dark:text-dark-ink">
              {attendanceSummary.totalPresent} / {attendanceSummary.totalEnrolled} presentes ({attendanceSummary.attendancePct}%)
            </p>
            <div className="flex flex-col gap-sm">
              {state.attendanceRecords.map((rec) => (
                <div key={rec.id} className="flex justify-between p-sm rounded bg-light-surface-subtle dark:bg-dark-surface-subtle">
                  <span className="font-body text-body-sm text-light-ink dark:text-dark-ink">
                    {rec.sundayDate} · {rec.roomName}
                  </span>
                  <span className="font-mono text-mono-sm text-light-ink dark:text-dark-ink">
                    {rec.present} / {rec.enrolled}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === "frequencia" && (
          <>
            <h2 className="font-title text-title-md text-light-ink dark:text-dark-ink">Frequência Média</h2>
            <p className="font-display text-display-md text-light-ink dark:text-dark-ink">
              {attendanceSummary.attendancePct}%
            </p>
            <p className="font-body text-body-sm text-light-muted dark:text-dark-muted">
              Baseado em {attendanceSummary.recordsCount} chamadas registradas.
            </p>
          </>
        )}

        {activeTab === "visitantes" && (
          <>
            <h2 className="font-title text-title-md text-light-ink dark:text-dark-ink">Visitantes</h2>
            <p className="font-display text-display-md text-light-ink dark:text-dark-ink">
              +{attendanceSummary.totalVisitors} visitantes
            </p>
            <div className="flex flex-col gap-sm">
              {state.attendanceRecords.map((rec) => (
                <div key={rec.id} className="flex justify-between p-sm rounded bg-light-surface-subtle dark:bg-dark-surface-subtle">
                  <span className="font-body text-body-sm text-light-ink dark:text-dark-ink">{rec.roomName}</span>
                  <span className="font-mono text-mono-sm text-light-ink dark:text-dark-ink">+{rec.visitors}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === "escala" && (
          <>
            <h2 className="font-title text-title-md text-light-ink dark:text-dark-ink">Escalas Registradas</h2>
            <div className="flex flex-col gap-sm">
              {state.assignments.map((a) => (
                <div key={a.id} className="flex justify-between p-sm rounded bg-light-surface-subtle dark:bg-dark-surface-subtle">
                  <span className="font-body text-body-sm text-light-ink dark:text-dark-ink">
                    {a.sundayDate} · {a.moment} · {a.targetName}
                  </span>
                  <span className="font-label text-label-sm text-light-ink dark:text-dark-ink">{a.personName}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === "excecoes" && (
          <>
            <h2 className="font-title text-title-md text-light-ink dark:text-dark-ink">Exceções</h2>
            <p className="font-body text-body-sm text-light-muted dark:text-dark-muted">
              Total: {exceptionsSummary.total} ({exceptionsSummary.swaps} trocas · {exceptionsSummary.noClassSundays} domingos sem aula)
            </p>
            <div className="flex flex-col gap-sm">
              {state.exceptions.map((ex) => (
                <div key={ex.id} className="flex justify-between p-sm rounded bg-light-surface-subtle dark:bg-dark-surface-subtle">
                  <span className="font-body text-body-sm text-light-ink dark:text-dark-ink">
                    {ex.sundayDate} · {ex.description}
                  </span>
                  <span className="font-label text-label-sm uppercase text-light-muted dark:text-dark-muted">
                    {ex.type === "troca" ? "Troca" : "Sem aula"}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
