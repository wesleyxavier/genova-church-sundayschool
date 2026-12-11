"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { AppLink } from "@/app/lib/navigation";
import { members, Member } from "@/app/lib/mock-data";

const ALL_LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const INITIAL_VISIBLE = 5;

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function getLetter(name: string): string {
  return name.trim().split(/\s+/)[0][0].toUpperCase();
}

function statusBadge(status: Member["status"]): { label: string; className: string } {
  switch (status) {
    case "ativo":
      return {
        label: "Ativo",
        className:
          "bg-light-success-bg text-light-success border-light-success",
      };
    case "inativo":
      return {
        label: "Inativo",
        className:
          "bg-light-surface-subtle text-light-muted border-light-line",
      };
    case "ausente":
      return {
        label: "Ausente",
        className:
          "bg-light-warning-bg text-light-warning border-light-gold",
      };
    default:
      return {
        label: status,
        className:
          "bg-light-surface-subtle text-light-muted border-light-line",
      };
  }
}

export default function MembersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("todos");
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(
    new Set(),
  );
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const filtered = useMemo(() => {
    let result = members;
    if (search.trim()) {
      const q = search.toLowerCase().trim();
      result = result.filter(
        (m: Member) =>
          m.name.toLowerCase().includes(q) ||
          m.email.toLowerCase().includes(q) ||
          m.phone.includes(q) ||
          m.cpf.includes(q),
      );
    }
    if (statusFilter !== "todos") {
      result = result.filter((m: Member) => m.status === statusFilter);
    }
    return result;
  }, [search, statusFilter]);

  const grouped = useMemo(() => {
    const map = new Map<string, Member[]>();
    for (const m of filtered) {
      const letter = getLetter(m.name);
      if (!map.has(letter)) map.set(letter, []);
      map.get(letter)!.push(m);
    }
    for (const arr of map.values()) {
      arr.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
    }
    const sorted = new Map<string, Member[]>();
    for (const letter of ALL_LETTERS) {
      if (map.has(letter)) {
        sorted.set(letter, map.get(letter)!);
      }
    }
    return sorted;
  }, [filtered]);

  const toggleGroup = (letter: string) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(letter)) next.delete(letter);
      else next.add(letter);
      return next;
    });
  };

  const visibleCount = (letter: string) => {
    if (expandedGroups.has(letter)) return grouped.get(letter)!.length;
    return INITIAL_VISIBLE;
  };

  const hasMore = (letter: string) => {
    return (grouped.get(letter)?.length ?? 0) > INITIAL_VISIBLE;
  };

  const scrollToSection = (letter: string) => {
    const el = sectionRefs.current[letter];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const [activeLetter, setActiveLetter] = useState<string>("");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveLetter(entry.target.id.replace("letter-", ""));
          }
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 },
    );
    for (const letter of grouped.keys()) {
      const el = sectionRefs.current[letter];
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [grouped]);

  const hasResults = filtered.length > 0;

  return (
    <div className="min-h-screen bg-light-cream dark:bg-dark-cream">
      {/* Page content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Search bar */}
        <div className="mb-4">
          <div className="relative">
            <span className="font-icon absolute left-3 top-1/2 -translate-y-1/2 text-light-muted dark:text-dark-muted">
              search
            </span>
            <input
              type="text"
              placeholder="Buscar por nome, CPF, telefone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-md border border-light-line dark:border-dark-line bg-light-surface dark:bg-dark-surface pl-10 pr-4 py-2.5 text-body-md text-light-ink dark:text-dark-ink placeholder-light-muted dark:placeholder-dark-muted outline-none transition-colors focus:border-light-brand dark:focus:border-dark-brand focus:ring-1 focus:ring-light-brand dark:focus:ring-dark-brand"
            />
          </div>
        </div>

        {/* Filter chips */}
        <div className="flex flex-wrap gap-2 mb-4">
          {["todos", "ativo", "inativo", "ausente"].map((filter) => {
            const isActive = statusFilter === filter;
            const label =
              filter === "todos"
                ? "Todos"
                : filter.charAt(0).toUpperCase() + filter.slice(1);
            const borderClass = isActive
              ? "border-light-brand dark:border-dark-brand"
              : "border-light-line dark:border-dark-line";
            const textClass = isActive
              ? "text-light-brand dark:text-dark-brand"
              : "text-light-muted dark:text-dark-muted";
            const bgClass = isActive
              ? "bg-light-accent-soft dark:bg-dark-accent-soft"
              : "bg-light-surface dark:bg-dark-surface";
            return (
              <button
                key={filter}
                onClick={() => setStatusFilter(filter)}
                className={`inline-flex items-center rounded-full border px-4 py-1.5 text-label-sm transition-colors ${borderClass} ${textClass} ${bgClass}`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Add button — desktop only */}
        <div className="hidden md:block mb-4">
          <AppLink
            href="/members/new"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-light-gold px-5 py-2.5 text-label-lg font-semibold text-light-green dark:text-dark-green shadow-sm transition-colors hover:opacity-90 active:opacity-80"
          >
            <span className="font-icon text-base">add</span>
            Adicionar Membro
          </AppLink>
        </div>
        <div className="flex gap-6">
          {/* Alphabetical index — desktop sidebar */}
          <nav
            className="hidden lg:flex flex-col sticky top-40 self-start w-10 gap-0.5 py-2"
            aria-label="Índice alfabético"
          >
            {ALL_LETTERS.map((letter) => {
              const hasMembers = grouped.has(letter);
              const isActive = activeLetter === letter;
              return (
                <button
                  key={letter}
                  onClick={() => scrollToSection(letter)}
                  disabled={!hasMembers}
                  className={`flex items-center justify-center w-10 h-7 text-xs font-semibold rounded transition-colors ${
                    !hasMembers
                      ? "text-light-line dark:text-dark-line cursor-default"
                      : isActive
                        ? "bg-light-brand dark:bg-dark-brand text-light-on-brand dark:text-dark-on-brand"
                        : "text-light-muted dark:text-dark-muted hover:text-light-brand dark:hover:text-dark-brand hover:bg-light-accent-soft dark:hover:bg-dark-accent-soft"
                  }`}
                  aria-label={`Ir para letra ${letter}`}
                >
                  {letter}
                </button>
              );
            })}
          </nav>

          {/* Member list */}
          <div className="flex-1 min-w-0">
            {!hasResults ? (
              <div className="flex flex-col items-center justify-center py-20 text-light-muted dark:text-dark-muted">
                <span className="font-icon text-4xl mb-3">
                  person_search
                </span>
                <p className="text-body-md">Nenhum membro encontrado.</p>
              </div>
            ) : (
              <>
                {Array.from(grouped.entries()).map(
                  ([letter, groupMembers]) => (
                    <div key={letter}>
                      {/* Section header */}
                      <div
                        ref={(el) => {
                          sectionRefs.current[letter] = el;
                        }}
                        id={`letter-${letter}`}
                        className="sticky top-[140px] z-20 py-3 -mx-4 px-4 bg-light-cream/95 dark:bg-dark-cream/95 backdrop-blur-sm border-b border-light-line dark:border-dark-line"
                      >
                        <span className="font-display text-headline-lg text-light-brand dark:text-dark-brand">
                          {letter}
                        </span>
                        <span className="text-body-sm text-light-muted dark:text-dark-muted ml-2">
                          ({groupMembers.length})
                        </span>
                      </div>

                      {/* Member rows */}
                      <div className="mt-2 space-y-2">
                        {groupMembers
                          .slice(0, visibleCount(letter))
                          .map((member) => {
                            const badge = statusBadge(member.status);
                            return (
                              <AppLink
                                key={member.id}
                                href={`/members/${member.id}`}
                                className="flex items-center gap-4 rounded-[14px] bg-light-surface dark:bg-dark-surface px-4 py-3 shadow-sm transition-colors hover:shadow-md hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle"
                              >
                                {/* Avatar */}
                                <div className="flex-shrink-0 w-11 h-11 rounded-full bg-light-brand dark:bg-dark-brand text-light-on-brand dark:text-dark-on-brand flex items-center justify-center text-body-sm font-semibold">
                                  {getInitials(member.name)}
                                </div>

                                {/* Info */}
                                <div className="flex-1 min-w-0">
                                  <p className="text-title-md font-semibold text-light-ink dark:text-dark-ink truncate">
                                    {member.name}
                                  </p>
                                  <p className="text-body-sm text-light-muted dark:text-dark-muted truncate">
                                    {member.email}
                                  </p>
                                  <p className="text-body-sm text-light-muted dark:text-dark-muted truncate">
                                    {member.phone}
                                  </p>
                                </div>

                                {/* Status badge */}
                                <span
                                  className={`flex-shrink-0 inline-flex items-center rounded-full border px-3 py-0.5 text-label-sm font-semibold ${badge.className}`}
                                >
                                  {badge.label}
                                </span>
                              </AppLink>
                            );
                          })}
                      </div>

                      {/* Show more button */}
                      {hasMore(letter) && (
                        <button
                          onClick={() => toggleGroup(letter)}
                          className="mt-2 w-full text-center text-label-sm font-semibold text-light-brand dark:text-dark-brand hover:underline py-2 transition-colors"
                        >
                          Mostrar mais
                        </button>
                      )}
                    </div>
                  ),
                )}
              </>
            )}
          </div>
        </div>

        {/* Mobile alphabetical index — horizontal scroll */}
        <nav
          className="lg:hidden sticky bottom-0 z-30 bg-light-surface dark:bg-dark-surface border-t border-light-line dark:border-dark-line py-2 -mx-4 px-4"
          aria-label="Índice alfabético"
        >
          <div className="flex gap-1 overflow-x-auto pb-1">
            {ALL_LETTERS.map((letter) => {
              const hasMembers = grouped.has(letter);
              const isActive = activeLetter === letter;
              return (
                <button
                  key={letter}
                  onClick={() => scrollToSection(letter)}
                  disabled={!hasMembers}
                  className={`flex-shrink-0 w-8 h-8 flex items-center justify-center text-xs font-semibold rounded transition-colors ${
                    !hasMembers
                      ? "text-light-line dark:text-dark-line cursor-default"
                      : isActive
                        ? "bg-light-brand dark:bg-dark-brand text-light-on-brand dark:text-dark-on-brand"
                        : "text-light-muted dark:text-dark-muted hover:text-light-brand dark:hover:text-dark-brand"
                  }`}
                  aria-label={`Ir para letra ${letter}`}
                >
                  {letter}
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
