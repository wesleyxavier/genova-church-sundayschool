"use client";

import { useState } from "react";
import {
  DEFAULT_SUNDAY_SCHEDULE,
  assignScheduleSlot,
  loadDomainState,
  publishSchedule,
  saveDomainState,
  setSundaySchedule,
  swapScheduleAssignment,
  type AssignmentKind,
  type SundayMoment,
  type SundaySchoolDomainState,
} from "@/app/lib/sundayschool-domain";

const MOMENTS: SundayMoment[] = ["Abertura", "Aulas", "Encerramento"];

export default function EscalaPage() {
  const [state, setState] = useState<SundaySchoolDomainState>(() => loadDomainState());
  const [sundayDate, setSundayDate] = useState("2026-12-14");
  const [moment, setMoment] = useState<SundayMoment>("Aulas");
  const [kind, setKind] = useState<AssignmentKind>("professor");
  const [targetName, setTargetName] = useState("");
  const [personName, setPersonName] = useState("");
  const [swapId, setSwapId] = useState<string | null>(null);
  const [swapPerson, setSwapPerson] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const schedule = state.schedules[sundayDate] ?? DEFAULT_SUNDAY_SCHEDULE;
  const assignments = state.assignments.filter((a) => a.sundayDate === sundayDate);
  const isPublished = Boolean(state.publishedSundays[sundayDate]);

  function updateState(next: SundaySchoolDomainState) {
    setState(next);
    saveDomainState(next);
  }

  function handleSaveDefaultSchedule() {
    if (!state) return;
    updateState(setSundaySchedule(state, sundayDate, schedule));
    setFeedback("Cronograma do domingo salvo.");
    setError(null);
  }

  function handleAssign(e: React.FormEvent) {
    e.preventDefault();
    if (!state) return;
    if (!targetName.trim() || !personName.trim()) {
      setError("Preencha o alvo (sala ou rito) e o nome da pessoa.");
      return;
    }
    const res = assignScheduleSlot(state, {
      sundayDate,
      moment,
      kind,
      targetName,
      personName,
    });
    if (!res.ok) {
      setError(res.error);
      setFeedback(null);
      return;
    }
    updateState(res.state);
    setTargetName("");
    setPersonName("");
    setError(null);
    setFeedback("Alocação adicionada à escala.");
  }

  function handlePublish() {
    if (!state) return;
    updateState(publishSchedule(state, sundayDate));
    setError(null);
    setFeedback(`Escala de ${sundayDate} publicada com sucesso.`);
  }

  function handleSwap(assignmentId: string) {
    if (!state) return;
    const res = swapScheduleAssignment(state, {
      assignmentId,
      newPersonName: swapPerson,
      actorRole: "professor",
    });
    if (!res.ok) {
      setError(res.error);
      setFeedback(null);
      return;
    }
    updateState(res.state);
    setSwapId(null);
    setSwapPerson("");
    setError(null);
    setFeedback("Troca de escala realizada com sucesso.");
  }

  return (
    <div className="flex flex-col gap-xl">
      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-lg">
        <div className="flex flex-col gap-xs">
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-ink dark:text-dark-ink">
            Escala e Cronograma
          </h1>
          <p className="font-body text-body-md text-light-muted dark:text-dark-muted">
            Monte o cronograma do domingo, escale professores e ritos do salão e publique a escala.
          </p>
        </div>
        <div className="flex items-center gap-sm">
          <input
            type="date"
            aria-label="Data do domingo"
            value={sundayDate}
            onChange={(e) => {
              setSundayDate(e.target.value);
              setError(null);
              setFeedback(null);
            }}
            className="px-md py-sm rounded bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line text-light-ink dark:text-dark-ink font-body text-body-sm"
          />
          <button
            type="button"
            onClick={handlePublish}
            disabled={isPublished}
            className="px-md py-sm rounded bg-light-green dark:bg-dark-green text-light-on-green dark:text-dark-on-green font-label text-label-sm disabled:opacity-50"
          >
            {isPublished ? "Escala publicada" : "Publicar escala"}
          </button>
        </div>
      </header>

      {error && (
        <div role="alert" className="p-md rounded bg-light-danger-bg dark:bg-dark-danger-bg text-light-on-danger-bg dark:text-dark-on-danger-bg font-body text-body-sm">
          {error}
        </div>
      )}
      {feedback && (
        <div className="p-md rounded bg-light-accent-soft dark:bg-dark-accent-soft text-light-accent dark:text-dark-accent font-body text-body-sm">
          {feedback}
        </div>
      )}

      <section className="bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line rounded p-lg flex flex-col gap-md">
        <div className="flex items-center justify-between">
          <h2 className="font-title text-title-md text-light-ink dark:text-dark-ink">Cronograma do Domingo</h2>
          <button
            type="button"
            onClick={handleSaveDefaultSchedule}
            className="px-md py-xs rounded border border-light-line dark:border-dark-line font-label text-label-sm text-light-ink dark:text-dark-ink hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle"
          >
            Salvar cronograma
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
          {schedule.map((block) => (
            <div key={block.moment} className="p-md rounded bg-light-surface-subtle dark:bg-dark-surface-subtle flex flex-col gap-xs">
              <span className="font-title text-title-sm text-light-ink dark:text-dark-ink">{block.moment}</span>
              <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted">
                {block.startTime} – {block.endTime}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line rounded p-lg flex flex-col gap-md">
        <h2 className="font-title text-title-md text-light-ink dark:text-dark-ink">Alocar Professor ou Rito</h2>
        <form onSubmit={handleAssign} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-sm">
          <select
            aria-label="Momento"
            value={moment}
            onChange={(e) => setMoment(e.target.value as SundayMoment)}
            className="px-md py-sm rounded bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line text-light-ink dark:text-dark-ink font-body text-body-sm"
          >
            {MOMENTS.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
          <select
            aria-label="Tipo"
            value={kind}
            onChange={(e) => setKind(e.target.value as AssignmentKind)}
            className="px-md py-sm rounded bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line text-light-ink dark:text-dark-ink font-body text-body-sm"
          >
            <option value="professor">Professor (Sala)</option>
            <option value="rito">Rito do Salão</option>
          </select>
          <input
            type="text"
            placeholder={kind === "professor" ? "Nome da sala" : "Nome do rito (ex: Oração)"}
            value={targetName}
            onChange={(e) => setTargetName(e.target.value)}
            className="px-md py-sm rounded bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line text-light-ink dark:text-dark-ink font-body text-body-sm"
          />
          <input
            type="text"
            placeholder="Pessoa escalada"
            value={personName}
            onChange={(e) => setPersonName(e.target.value)}
            className="px-md py-sm rounded bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line text-light-ink dark:text-dark-ink font-body text-body-sm"
          />
          <button
            type="submit"
            className="px-md py-sm rounded bg-light-green dark:bg-dark-green text-light-on-green dark:text-dark-on-green font-label text-label-sm"
          >
            Adicionar à escala
          </button>
        </form>

        <div className="flex flex-col gap-sm pt-sm border-t border-light-line dark:border-dark-line">
          {assignments.length === 0 ? (
            <p className="font-body text-body-sm text-light-muted dark:text-dark-muted">
              Nenhuma alocação registrada para este domingo.
            </p>
          ) : (
            assignments.map((a) => (
              <div key={a.id} className="flex flex-col gap-sm p-sm rounded bg-light-surface-subtle dark:bg-dark-surface-subtle">
                <div className="flex items-center justify-between gap-sm">
                  <div className="flex items-center gap-sm">
                    <span className="font-label text-label-sm px-sm py-xs rounded-full bg-light-info-bg dark:bg-dark-info-bg text-light-on-info-bg dark:text-dark-on-info-bg">
                      {a.moment}
                    </span>
                    <span className="font-body text-body-sm text-light-ink dark:text-dark-ink">
                      <strong>{a.targetName}</strong> · {a.personName}
                    </span>
                  </div>
                  <div className="flex items-center gap-sm">
                    <span className="font-label text-label-sm text-light-muted dark:text-dark-muted uppercase">
                      {a.kind}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSwapId(swapId === a.id ? null : a.id);
                        setSwapPerson("");
                        setError(null);
                      }}
                      className="px-sm py-xs rounded border border-light-line dark:border-dark-line font-label text-label-sm text-light-ink dark:text-dark-ink"
                    >
                      Trocar escala
                    </button>
                  </div>
                </div>
                {swapId === a.id && (
                  <div className="flex flex-wrap items-center gap-sm pt-xs">
                    <input
                      type="text"
                      aria-label="Novo professor ou responsável"
                      placeholder="Nome do substituto"
                      value={swapPerson}
                      onChange={(e) => setSwapPerson(e.target.value)}
                      className="px-md py-xs rounded bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line text-light-ink dark:text-dark-ink font-body text-body-sm"
                    />
                    <button
                      type="button"
                      onClick={() => handleSwap(a.id)}
                      className="px-md py-xs rounded bg-light-green dark:bg-dark-green text-light-on-green dark:text-dark-on-green font-label text-label-sm"
                    >
                      Confirmar troca
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
