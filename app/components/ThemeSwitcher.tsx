"use client";

import { applyTheme } from "@/app/lib/theme";

/** Seletor Claro/Escuro (sidebar desktop). Estado visual via variante `dark:` (sem useState). */
export function ThemeSwitcher() {
  return (
    <div className="flex items-center justify-between px-xs">
      <span className="font-label text-label-sm text-light-muted dark:text-dark-muted">Tema</span>
      <div
        className="inline-flex items-center bg-light-surface-subtle dark:bg-dark-surface-subtle p-xs rounded gap-xs"
        role="group"
        aria-label="Seletor de tema"
      >
        <button
          type="button"
          aria-label="Tema claro"
          onClick={() => applyTheme("light")}
          className="px-sm py-xs rounded-sm font-label text-label-sm bg-light-surface dark:bg-transparent text-light-ink dark:text-dark-muted transition-colors duration-state-change"
        >
          Claro
        </button>
        <button
          type="button"
          aria-label="Tema escuro"
          onClick={() => applyTheme("dark")}
          className="px-sm py-xs rounded-sm font-label text-label-sm bg-transparent text-light-muted dark:bg-dark-surface dark:text-dark-ink transition-colors duration-state-change"
        >
          Escuro
        </button>
      </div>
    </div>
  );
}

/** Botão único de alternar tema (top bar mobile). */
export function MobileThemeToggle() {
  return (
    <button
      type="button"
      aria-label="Alternar tema"
      onClick={() => applyTheme(document.documentElement.classList.contains("dark") ? "light" : "dark")}
      className="w-9 h-9 rounded flex items-center justify-center bg-light-surface/10 text-light-on-brand dark:text-dark-on-brand shrink-0 transition-colors duration-state-change hover:bg-light-surface/20"
    >
      <span className="material-symbols-outlined text-[20px] dark:hidden" aria-hidden="true">dark_mode</span>
      <span className="material-symbols-outlined text-[20px] hidden dark:inline-block" aria-hidden="true">light_mode</span>
    </button>
  );
}
