export interface NavItem {
  label: string;
  href: string;
  icon: string;
  /** Rotas que também marcam este item como ativo. */
  match?: string[];
}

export const navItems: NavItem[] = [
  { label: "Salas", href: "/", icon: "meeting_room", match: ["/rooms"] },
  { label: "Chamadas", href: "/chamadas", icon: "fact_check" },
  { label: "Escala", href: "/escala", icon: "calendar_month" },
  { label: "Relatórios", href: "/relatorios", icon: "bar_chart" },
];

export function isNavActive(item: NavItem, pathname: string | null): boolean {
  if (!pathname) return false;
  if (item.href === "/") {
    return pathname === "/" || (item.match ?? []).some((m) => pathname.startsWith(m));
  }
  return pathname === item.href || pathname.startsWith(item.href + "/");
}
