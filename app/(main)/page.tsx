"use client";

import { useState } from "react";
import { AppLink } from "@/app/lib/navigation";
import { summaryStats, groupLabels, NEXT_CLASS, type Room, type RoomGroup } from "@/app/lib/mock-data";
import {
  copyRoomsFromPreviousYear,
  createRoomForYear,
  loadDomainState,
  saveDomainState,
  type SundaySchoolDomainState,
} from "@/app/lib/sundayschool-domain";

type Filter = "todas" | RoomGroup;

const filters: { key: Filter; label: string }[] = [
  { key: "todas", label: "Todas as salas" },
  { key: "adultos", label: groupLabels.adultos },
  { key: "infantil", label: groupLabels.infantil },
];

const summaryCards = [
  {
    title: "Presentes hoje",
    icon: "how_to_reg",
    iconClass: "bg-light-accent-soft dark:bg-dark-accent-soft text-light-accent dark:text-dark-accent",
    value: `${summaryStats.present} / ${summaryStats.enrolled}`,
    caption: `${summaryStats.attendancePct}% de frequência · +${summaryStats.visitors} visitantes hoje`,
  },
  {
    title: "Próxima aula",
    icon: "event",
    iconClass: "bg-light-gold-soft dark:bg-dark-gold-soft text-light-on-gold-soft dark:text-dark-on-gold-soft",
    value: NEXT_CLASS.short,
    caption: `Domingo · ${NEXT_CLASS.time} · ${summaryStats.roomsConfirmed} salas confirmadas`,
  },
  {
    title: "Escala de professores",
    icon: "swap_horiz",
    iconClass: "bg-light-info-bg dark:bg-dark-info-bg text-light-info dark:text-dark-info",
    value: `${summaryStats.teachersCovered} / ${summaryStats.roomsConfirmed}`,
    caption: `Todas cobertas · ${summaryStats.swaps} troca confirmada`,
  },
];

const chipActive = "bg-light-green dark:bg-dark-green text-light-on-green dark:text-dark-on-green";
const chipIdle =
  "bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line text-light-ink dark:text-dark-ink hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle";

function plural(n: number, one: string, many: string) {
  return `${n} ${n === 1 ? one : many}`;
}

function RoomCard({ room }: { room: Room }) {
  return (
    <article className="h-full bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line rounded p-lg flex flex-col justify-between gap-md">
      <div className="flex flex-col gap-md">
        <header className="flex flex-col gap-sm">
          <div className="flex items-center justify-between gap-sm">
            <span className="font-label text-label-sm text-light-muted dark:text-dark-muted">{room.location}</span>
            <div className="flex items-center gap-xs">
              <span className="font-label text-label-sm px-sm py-xs rounded-full bg-light-info-bg dark:bg-dark-info-bg text-light-on-info-bg dark:text-dark-on-info-bg shrink-0">
                Próxima: {NEXT_CLASS.short}
              </span>
              <button
                type="button"
                aria-label="Excluir ou desativar sala"
                className="remove-room-btn w-7 h-7 rounded-sm inline-flex items-center justify-center text-light-muted dark:text-dark-muted hover:bg-light-danger-bg dark:hover:bg-dark-danger-bg hover:text-light-on-danger-bg dark:hover:text-dark-on-danger-bg transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">close</span>
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-xs">
            <h2 className="font-title text-title-md text-light-ink dark:text-dark-ink">{room.name}</h2>
            <p className="font-body text-body-sm text-light-muted dark:text-dark-muted">{room.teacher}</p>
          </div>
        </header>
        <div className="flex items-center justify-between pt-sm border-t border-light-line dark:border-dark-line">
          {room.present !== undefined ? (
            <>
              <span className="font-mono text-mono-sm text-light-ink dark:text-dark-ink tabular-nums">
                {room.present} / {room.enrolled} presentes
              </span>
              <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted tabular-nums">
                +{plural(room.visitors, "visitante", "visitantes")}
              </span>
            </>
          ) : (
            <>
              <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted tabular-nums">
                {room.enrolled} matriculados
              </span>
              {room.teacherSwap && (
                <span className="font-label text-label-sm px-sm py-xs rounded-full bg-light-gold-soft dark:bg-dark-gold-soft text-light-on-gold-soft dark:text-dark-on-gold-soft">
                  Troca de escala
                </span>
              )}
            </>
          )}
        </div>
      </div>
      <footer className="flex items-center gap-sm">
        <AppLink
          href={`/rooms/${room.id}`}
          className="w-full inline-flex items-center justify-center gap-xs px-md py-sm rounded bg-light-surface-subtle dark:bg-dark-surface-subtle text-light-ink dark:text-dark-ink hover:bg-light-accent-soft dark:hover:bg-dark-accent-soft font-label text-label-sm transition-colors duration-state-change ease-state-change"
        >
          Abrir sala
        </AppLink>
      </footer>
    </article>
  );
}

export default function HomePage() {
  const [domainState, setDomainState] = useState<SundaySchoolDomainState>(() => loadDomainState());
  const [selectedYear, setSelectedYear] = useState(2026);
  const [filter, setFilter] = useState<Filter>("todas");
  const [showNewRoomForm, setShowNewRoomForm] = useState(false);
  const [newName, setNewName] = useState("");
  const [newLocation, setNewLocation] = useState("");
  const [newTeacher, setNewTeacher] = useState("");
  const [newGroup, setNewGroup] = useState<RoomGroup>("adultos");

  const yearRooms: Room[] = domainState.rooms
    .filter((r) => r.year === selectedYear)
    .map((r) => ({
      id: r.id,
      location: r.location,
      name: r.name,
      group: r.group,
      teacher: r.teacher,
      enrolled: r.enrolledStudents.length,
      present: r.present,
      visitors: r.visitors,
      teacherSwap: r.teacherSwap,
    }));

  const visible = filter === "todas" ? yearRooms : yearRooms.filter((r) => r.group === filter);

  function updateDomain(next: SundaySchoolDomainState) {
    setDomainState(next);
    saveDomainState(next);
  }

  function handleCreateRoom(e: React.FormEvent) {
    e.preventDefault();
    if (!newName.trim() || !newLocation.trim() || !newTeacher.trim()) return;
    const next = createRoomForYear(domainState, {
      year: selectedYear,
      name: newName,
      location: newLocation,
      group: newGroup,
      teacher: newTeacher,
    });
    updateDomain(next);
    setNewName("");
    setNewLocation("");
    setNewTeacher("");
    setShowNewRoomForm(false);
  }

  function handleCopyPreviousYear() {
    const next = copyRoomsFromPreviousYear(domainState, selectedYear - 1, selectedYear);
    updateDomain(next);
  }

  return (
    <>
      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-lg">
        <div className="flex flex-col gap-xs">
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-ink dark:text-dark-ink">
            Escola Bíblica
          </h1>
          <p className="font-body text-body-md text-light-muted dark:text-dark-muted">
            {summaryStats.currentDateLabel} — Acompanhe salas, listas impressas e importação de chamadas
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-md">
          <select
            aria-label="Ano letivo"
            value={selectedYear}
            onChange={(e) => setSelectedYear(Number(e.target.value))}
            className="px-md py-sm rounded bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line text-light-ink dark:text-dark-ink font-label text-label-sm"
          >
            <option value={2026}>2026</option>
            <option value={2027}>2027</option>
          </select>
          <button
            type="button"
            onClick={handleCopyPreviousYear}
            className="inline-flex items-center justify-center gap-sm px-md py-md rounded border border-light-line dark:border-dark-line bg-light-surface dark:bg-dark-surface text-light-ink dark:text-dark-ink hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle font-label text-label-sm"
          >
            Copiar de {selectedYear - 1}
          </button>
          <button
            type="button"
            onClick={() => setShowNewRoomForm((v) => !v)}
            className="inline-flex items-center justify-center gap-sm px-lg py-md rounded bg-light-green dark:bg-dark-green text-light-on-green dark:text-dark-on-green hover:bg-light-accent dark:hover:bg-dark-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-focus dark:focus-visible:ring-dark-focus transition-colors duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">add</span>
            <span className="font-label text-label-lg">Nova sala</span>
          </button>
        </div>
      </header>

      {showNewRoomForm && (
        <form
          onSubmit={handleCreateRoom}
          className="bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line rounded p-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-sm"
        >
          <input
            type="text"
            placeholder="Nome da turma"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="px-md py-sm rounded bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line text-light-ink dark:text-dark-ink font-body text-body-sm"
          />
          <input
            type="text"
            placeholder="Local (ex: Sala 3)"
            value={newLocation}
            onChange={(e) => setNewLocation(e.target.value)}
            className="px-md py-sm rounded bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line text-light-ink dark:text-dark-ink font-body text-body-sm"
          />
          <input
            type="text"
            placeholder="Professor"
            value={newTeacher}
            onChange={(e) => setNewTeacher(e.target.value)}
            className="px-md py-sm rounded bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line text-light-ink dark:text-dark-ink font-body text-body-sm"
          />
          <select
            aria-label="Faixa"
            value={newGroup}
            onChange={(e) => setNewGroup(e.target.value as RoomGroup)}
            className="px-md py-sm rounded bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line text-light-ink dark:text-dark-ink font-body text-body-sm"
          >
            <option value="adultos">{groupLabels.adultos}</option>
            <option value="infantil">{groupLabels.infantil}</option>
          </select>
          <button
            type="submit"
            className="px-md py-sm rounded bg-light-green dark:bg-dark-green text-light-on-green dark:text-dark-on-green font-label text-label-sm"
          >
            Criar turma
          </button>
        </form>
      )}

      <section aria-label="Resumo do domingo" className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
        {summaryCards.map((c) => (
          <article
            key={c.title}
            className="h-full bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line rounded p-lg flex flex-col justify-between gap-md"
          >
            <header className="flex items-center justify-between gap-sm">
              <h2 className="font-title text-title-md text-light-ink dark:text-dark-ink">{c.title}</h2>
              <span className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${c.iconClass}`}>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">{c.icon}</span>
              </span>
            </header>
            <div className="flex flex-col gap-xs">
              <p className="font-display text-display-lg-mobile lg:text-display-lg text-light-ink dark:text-dark-ink tabular-nums">{c.value}</p>
              <p className="font-body text-body-sm text-light-muted dark:text-dark-muted">{c.caption}</p>
            </div>
          </article>
        ))}
      </section>

      <section aria-label="Filtro de salas" className="flex flex-wrap items-center justify-between gap-md">
        <div className="flex flex-wrap items-center gap-xs" role="group" aria-label="Filtrar salas por faixa">
          {filters.map((f) => (
            <button
              key={f.key}
              type="button"
              aria-pressed={filter === f.key}
              onClick={() => setFilter(f.key)}
              className={`px-md py-sm rounded-full font-label text-label-sm transition-colors duration-state-change ease-state-change ${
                filter === f.key ? chipActive : chipIdle
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <p className="font-mono text-mono-sm text-light-muted dark:text-dark-muted tabular-nums">
          Trimestre: {summaryStats.quarter}
        </p>
      </section>

      <section aria-label="Salas da Escola Bíblica" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-lg items-stretch">
        {visible.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </section>
    </>
  );
}
