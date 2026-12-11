"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems, isNavActive } from "@/app/lib/navigation";
import { rooms } from "@/app/lib/mock-data";
import { ThemeSwitcher } from "./ThemeSwitcher";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-60 lg:shrink-0 lg:sticky lg:top-0 lg:h-dvh bg-light-surface dark:bg-dark-surface border-r border-light-line dark:border-dark-line p-lg justify-between">
      <div className="flex flex-col gap-xl">
        {/* Brand */}
        <div className="flex items-center gap-md px-sm pt-xs">
          <div className="w-10 h-10 rounded bg-light-brand dark:bg-dark-brand text-light-on-brand dark:text-dark-on-brand flex items-center justify-center shrink-0 relative">
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">menu_book</span>
            <span className="w-2 h-2 rounded-full bg-light-gold dark:bg-dark-gold absolute -top-0.5 -right-0.5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="font-headline text-headline-md text-light-ink dark:text-dark-ink leading-tight">Genova EBD</p>
            <p className="font-label text-label-sm text-light-muted dark:text-dark-muted">App para igreja - foco Ipb</p>
          </div>
        </div>

        {/* Navegação principal */}
        <nav aria-label="Navegação principal" className="flex flex-col gap-xs">
          {navItems.map((item) => {
            const active = isNavActive(item, pathname);
            const showBadge = item.href === "/";
            return active ? (
              <Link
                key={item.href}
                href={item.href}
                aria-current="page"
                className="flex items-center justify-between px-md py-md rounded bg-light-accent-soft dark:bg-dark-accent-soft text-light-green dark:text-dark-green transition-colors duration-state-change ease-state-change"
              >
                <span className="flex items-center gap-md">
                  <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">{item.icon}</span>
                  <span className="font-label text-label-lg">{item.label}</span>
                </span>
                {showBadge && (
                  <span className="inline-flex items-center justify-center min-w-6 h-6 px-xs rounded-full bg-light-surface dark:bg-dark-surface text-light-green dark:text-dark-green font-mono text-mono-sm tabular-nums">
                    {rooms.length}
                  </span>
                )}
              </Link>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-md px-md py-md rounded text-light-muted dark:text-dark-muted hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle hover:text-light-ink dark:hover:text-dark-ink transition-colors duration-state-change ease-state-change"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">{item.icon}</span>
                <span className="font-label text-label-lg">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Rodapé: tema + contexto do app */}
      <div className="flex flex-col gap-md pt-lg border-t border-light-line dark:border-dark-line">
        <ThemeSwitcher />
        <div className="px-xs flex items-center gap-sm text-light-muted dark:text-dark-muted">
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">school</span>
          <span className="font-body text-body-sm">App Sunday School</span>
        </div>
      </div>
    </aside>
  );
}
