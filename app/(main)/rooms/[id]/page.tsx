"use client";

import { Suspense, useState } from "react";
import { AppLink, useParams } from "@/app/lib/navigation";
import { getRoomDetail, initials, NEXT_CLASS } from "@/app/lib/mock-data";
import {
  attachLessonMaterial,
  loadDomainState,
  recordRoomAttendance,
  registerPerson,
  saveDomainState,
  type PersonKind,
  type SundaySchoolDomainState,
} from "@/app/lib/sundayschool-domain";

const secondaryBtn =
  "inline-flex items-center justify-center gap-sm px-lg py-md rounded bg-light-surface dark:bg-dark-surface text-light-ink dark:text-dark-ink border border-light-line dark:border-dark-line hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-focus dark:focus-visible:ring-dark-focus transition-colors duration-state-change ease-state-change";

function RoomContent() {
  const params = useParams<{ id: string }>();
  const detail = getRoomDetail(params.id);
  const [printed, setPrinted] = useState(false);
  const [domainState, setDomainState] = useState<SundaySchoolDomainState>(() => loadDomainState());
  const [presentNames, setPresentNames] = useState<string[]>([]);
  const [visitorsCount, setVisitorsCount] = useState(0);
  const [personName, setPersonName] = useState("");
  const [personKind, setPersonKind] = useState<PersonKind>("nao_membro");
  const [personPhone, setPersonPhone] = useState("");
  const [materialTitle, setMaterialTitle] = useState("");
  const [materialFile, setMaterialFile] = useState("");
  const [teacherFeedback, setTeacherFeedback] = useState<string | null>(null);

  if (!detail) {
    return (
      <div className="py-2xl text-center flex flex-col items-center gap-md">
        <h1 className="font-display text-headline-lg text-light-ink dark:text-dark-ink">Sala não encontrada</h1>
        <p className="font-body text-body-md text-light-muted dark:text-dark-muted">
          A sala que você procura não existe ou foi removida.
        </p>
        <AppLink
          href="/"
          className="inline-flex items-center gap-sm px-lg py-md rounded bg-light-green dark:bg-dark-green text-light-on-green dark:text-dark-on-green font-label text-label-lg"
        >
          Voltar para Salas
        </AppLink>
      </div>
    );
  }

  const { room, averagePct, history, students } = detail;

  return (
    <>
      <div>
        <AppLink
          href="/"
          className="inline-flex items-center gap-xs font-label text-label-lg text-light-accent dark:text-dark-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-focus dark:focus-visible:ring-dark-focus rounded-sm"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_back</span>
          <span>Voltar para Salas</span>
        </AppLink>
      </div>

      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-lg">
        <div className="flex flex-col gap-xs">
          <div className="flex flex-wrap items-center gap-sm">
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-ink dark:text-dark-ink">
              {room.name}
            </h1>
            <span className="font-label text-label-sm px-sm py-xs rounded-full bg-light-info-bg dark:bg-dark-info-bg text-light-on-info-bg dark:text-dark-on-info-bg">
              Próxima aula: {NEXT_CLASS.short}
            </span>
          </div>
          <p className="font-body text-body-md text-light-muted dark:text-dark-muted">
            {room.location} · {room.teacher} · {room.enrolled} alunos matriculados
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-md">
          <button type="button" className={secondaryBtn}>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">upload_file</span>
            <span className="font-label text-label-lg">Importar CSV</span>
          </button>
          <button type="button" className={secondaryBtn}>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">fact_check</span>
            <span className="font-label text-label-lg">Ver chamadas</span>
          </button>
          <button
            type="button"
            onClick={() => setPrinted(true)}
            className="inline-flex items-center justify-center gap-sm px-lg py-md rounded bg-light-green dark:bg-dark-green text-light-on-green dark:text-dark-on-green hover:bg-light-accent dark:hover:bg-dark-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-focus dark:focus-visible:ring-dark-focus transition-colors duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">print</span>
            <span className="font-label text-label-lg">Imprimir lista de chamada</span>
          </button>
        </div>
      </header>

      {printed && (
        <div
          role="status"
          className="rounded p-md bg-light-info-bg dark:bg-dark-info-bg text-light-on-info-bg dark:text-dark-on-info-bg border border-light-line dark:border-dark-line flex items-center gap-sm"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">print</span>
          <p className="font-body text-body-sm">
            Folha de chamada da aula de {NEXT_CLASS.short}/2026 gerada com os {room.enrolled} alunos matriculados.
          </p>
        </div>
      )}

      <section
        aria-labelledby="chamadas-sala-title"
        className="bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line rounded p-xl flex flex-col gap-lg"
      >
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-sm pb-md border-b border-light-line dark:border-dark-line">
          <div className="flex flex-col gap-xs">
            <h2 id="chamadas-sala-title" className="font-headline text-headline-md text-light-ink dark:text-dark-ink">
              Chamadas registradas
            </h2>
            <p className="font-body text-body-sm text-light-muted dark:text-dark-muted">
              Histórico de presença desta sala por domingo
            </p>
          </div>
          <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted tabular-nums">
            Média: {averagePct}% de presença
          </span>
        </header>

        <div className="flex flex-col gap-sm">
          {history.map((h) => (
            <div
              key={h.short}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-md p-md rounded bg-light-cream dark:bg-dark-cream border border-light-line dark:border-dark-line"
            >
              <div className="flex items-center gap-md">
                <div
                  className={`w-10 h-10 rounded-sm flex flex-col items-center justify-center shrink-0 ${
                    h.latest
                      ? "bg-light-accent-soft dark:bg-dark-accent-soft text-light-on-accent-soft dark:text-dark-on-accent-soft"
                      : "bg-light-surface-subtle dark:bg-dark-surface-subtle text-light-ink dark:text-dark-ink"
                  }`}
                >
                  <span className="font-mono text-mono-sm leading-none tabular-nums">{h.short}</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-title text-title-md text-light-ink dark:text-dark-ink">{h.label}</span>
                  <span className="font-body text-body-sm text-light-muted dark:text-dark-muted">
                    {h.teacher} · {h.source}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-md">
                <span className="font-mono text-mono-sm text-light-ink dark:text-dark-ink tabular-nums">
                  {h.present} / {h.enrolled} presentes
                </span>
                {h.latest ? (
                  <span className="font-label text-label-sm px-sm py-xs rounded-full bg-light-gold-soft dark:bg-dark-gold-soft text-light-on-gold-soft dark:text-dark-on-gold-soft">
                    +{h.visitors} {h.visitors === 1 ? "visitante" : "visitantes"}
                  </span>
                ) : (
                  <span className="font-label text-label-sm px-sm py-xs rounded-full bg-light-success-bg dark:bg-dark-success-bg text-light-on-success-bg dark:text-dark-on-success-bg">
                    Concluída
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="alunos-sala-title"
        className="bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line rounded p-xl flex flex-col gap-lg"
      >
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-sm pb-md border-b border-light-line dark:border-dark-line">
          <div className="flex flex-col gap-xs">
            <h2 id="alunos-sala-title" className="font-headline text-headline-md text-light-ink dark:text-dark-ink">
              Alunos na lista de chamada
            </h2>
            <p className="font-body text-body-sm text-light-muted dark:text-dark-muted">
              Ordem alfabética usada na folha impressa para a aula de {NEXT_CLASS.short}
            </p>
          </div>
          <span className="font-mono text-mono-sm text-light-muted dark:text-dark-muted tabular-nums">
            {room.enrolled} matriculados
          </span>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
          {students.map((s) => (
            <div
              key={s.id}
              className="flex items-center gap-md p-md rounded bg-light-cream dark:bg-dark-cream border border-light-line dark:border-dark-line"
            >
              <div className="w-9 h-9 rounded-full bg-light-accent-soft dark:bg-dark-accent-soft text-light-on-accent-soft dark:text-dark-on-accent-soft flex items-center justify-center shrink-0 font-label text-label-sm">
                {initials(s.name)}
              </div>
              <div className="min-w-0">
                <p className="font-title text-title-md text-light-ink dark:text-dark-ink truncate">{s.name}</p>
                <p className="font-mono text-mono-sm text-light-muted dark:text-dark-muted tabular-nums">
                  {s.attendancePct}% presença
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {teacherFeedback && (
        <div
          role="status"
          className="rounded p-md bg-light-info-bg dark:bg-dark-info-bg text-light-on-info-bg dark:text-dark-on-info-bg border border-light-line dark:border-dark-line font-body text-body-sm"
        >
          {teacherFeedback}
        </div>
      )}

      <section
        aria-labelledby="visao-professor-chamada"
        className="bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line rounded p-xl flex flex-col gap-lg"
      >
        <h2 id="visao-professor-chamada" className="font-headline text-headline-md text-light-ink dark:text-dark-ink">
          Chamada da aula
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-sm">
          {students.map((s) => {
            const checked = presentNames.includes(s.name);
            return (
              <label
                key={s.id}
                className="flex items-center gap-sm p-sm rounded bg-light-surface-subtle dark:bg-dark-surface-subtle cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() =>
                    setPresentNames((prev) =>
                      prev.includes(s.name) ? prev.filter((n) => n !== s.name) : [...prev, s.name]
                    )
                  }
                />
                <span className="font-body text-body-sm text-light-ink dark:text-dark-ink">{s.name}</span>
              </label>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-md">
          <label className="flex items-center gap-sm font-body text-body-sm text-light-ink dark:text-dark-ink">
            Visitantes:
            <input
              type="number"
              min={0}
              aria-label="Quantidade de visitantes"
              value={visitorsCount}
              onChange={(e) => setVisitorsCount(Number(e.target.value) || 0)}
              className="w-20 px-sm py-xs rounded bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line"
            />
          </label>
          <button
            type="button"
            onClick={() => {
              const res = recordRoomAttendance(domainState, {
                sundayDate: "2026-12-14",
                roomId: room.id,
                presentStudents: presentNames,
                visitors: visitorsCount,
              });
              if (res.ok) {
                setDomainState(res.state);
                saveDomainState(res.state);
                setTeacherFeedback(
                  `Chamada salva: ${presentNames.length} presentes e ${visitorsCount} visitantes.`
                );
              }
            }}
            className="px-md py-sm rounded bg-light-green dark:bg-dark-green text-light-on-green dark:text-dark-on-green font-label text-label-sm"
          >
            Salvar chamada
          </button>
        </div>
      </section>

      <section
        aria-labelledby="visao-professor-cadastro"
        className="bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line rounded p-xl flex flex-col gap-md"
      >
        <h2 id="visao-professor-cadastro" className="font-headline text-headline-md text-light-ink dark:text-dark-ink">
          Cadastrar Membro ou Visitante
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-sm">
          <input
            type="text"
            aria-label="Nome da pessoa"
            placeholder="Nome completo"
            value={personName}
            onChange={(e) => setPersonName(e.target.value)}
            className="px-md py-sm rounded bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line font-body text-body-sm"
          />
          <select
            aria-label="Tipo de pessoa"
            value={personKind}
            onChange={(e) => setPersonKind(e.target.value as PersonKind)}
            className="px-md py-sm rounded bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line font-body text-body-sm"
          >
            <option value="nao_membro">Não-membro (Visitante)</option>
            <option value="membro">Membro</option>
          </select>
          <input
            type="text"
            aria-label="Telefone"
            placeholder="Telefone (opcional)"
            value={personPhone}
            onChange={(e) => setPersonPhone(e.target.value)}
            className="px-md py-sm rounded bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line font-body text-body-sm"
          />
          <button
            type="button"
            onClick={() => {
              const res = registerPerson(domainState, {
                name: personName,
                kind: personKind,
                phone: personPhone,
                roomId: room.id,
              });
              if (res.ok) {
                setDomainState(res.state);
                saveDomainState(res.state);
                setPersonName("");
                setPersonPhone("");
                setTeacherFeedback(`${res.person.name} cadastrado(a) como ${res.person.kind}.`);
              }
            }}
            className="px-md py-sm rounded bg-light-green dark:bg-dark-green text-light-on-green dark:text-dark-on-green font-label text-label-sm"
          >
            Cadastrar pessoa
          </button>
        </div>
      </section>

      <section
        aria-labelledby="visao-professor-material"
        className="bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line rounded p-xl flex flex-col gap-md"
      >
        <h2 id="visao-professor-material" className="font-headline text-headline-md text-light-ink dark:text-dark-ink">
          Material da aula
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-sm">
          <input
            type="text"
            aria-label="Título do material"
            placeholder="Título (ex: Estudo Romanos 8)"
            value={materialTitle}
            onChange={(e) => setMaterialTitle(e.target.value)}
            className="px-md py-sm rounded bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line font-body text-body-sm"
          />
          <input
            type="text"
            aria-label="Nome do arquivo"
            placeholder="Arquivo (ex: romanos-8.pdf)"
            value={materialFile}
            onChange={(e) => setMaterialFile(e.target.value)}
            className="px-md py-sm rounded bg-light-surface dark:bg-dark-surface border border-light-line dark:border-dark-line font-body text-body-sm"
          />
          <button
            type="button"
            onClick={() => {
              const res = attachLessonMaterial(domainState, {
                roomId: room.id,
                sundayDate: "2026-12-14",
                title: materialTitle,
                fileName: materialFile,
                attachedBy: room.teacher,
              });
              if (res.ok) {
                setDomainState(res.state);
                saveDomainState(res.state);
                setMaterialTitle("");
                setMaterialFile("");
                setTeacherFeedback(`Material "${res.material.title}" anexado.`);
              }
            }}
            className="px-md py-sm rounded bg-light-green dark:bg-dark-green text-light-on-green dark:text-dark-on-green font-label text-label-sm"
          >
            Anexar material
          </button>
        </div>
        {domainState.materials.filter((m) => m.roomId === room.id).length > 0 && (
          <ul className="flex flex-col gap-xs pt-sm border-t border-light-line dark:border-dark-line">
            {domainState.materials
              .filter((m) => m.roomId === room.id)
              .map((m) => (
                <li key={m.id} className="font-body text-body-sm text-light-ink dark:text-dark-ink">
                  {m.title} ({m.fileName})
                </li>
              ))}
          </ul>
        )}
      </section>
    </>
  );
}

export default function RoomPage() {
  return (
    <Suspense
      fallback={
        <p className="py-2xl text-center font-body text-body-md text-light-muted dark:text-dark-muted">Carregando...</p>
      }
    >
      <RoomContent />
    </Suspense>
  );
}
