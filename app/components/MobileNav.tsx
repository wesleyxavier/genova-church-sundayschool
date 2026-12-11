"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems, isNavActive } from "@/app/lib/navigation";

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegação mobile"
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-light-surface dark:bg-dark-surface border-t border-light-line dark:border-dark-line px-md py-sm grid grid-cols-4 gap-xs"
    >
      {navItems.map((item) => {
        const active = isNavActive(item, pathname);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`flex flex-col items-center gap-xs py-xs rounded ${
              active ? "text-light-green dark:text-dark-green" : "text-light-muted dark:text-dark-muted"
            }`}
          >
            <span
              className="material-symbols-outlined text-[20px]"
              style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
              aria-hidden="true"
            >
              {item.icon}
            </span>
            <span className="font-label text-label-sm">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
