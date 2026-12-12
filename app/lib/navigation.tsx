"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";

/* ========================================================================
 * Itens de navegação (Sidebar / MobileNav)
 * ====================================================================== */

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
  { label: "Aluno", href: "/aluno", icon: "school" },
  { label: "Responsável", href: "/responsavel", icon: "family_restroom" },
];

export function isNavActive(item: NavItem, pathname: string | null): boolean {
  if (!pathname) return false;
  if (item.href === "/") {
    return pathname === "/" || (item.match ?? []).some((m) => pathname.startsWith(m));
  }
  return pathname === item.href || pathname.startsWith(item.href + "/");
}

/* ========================================================================
 * Rotas da EBD e matcher (sem dependência de next/*)
 * ====================================================================== */

/** Padrões de rota da EBD. `:nome` captura um segmento. */
export const ROUTE_PATTERNS = [
  "/",
  "/rooms/:id",
  "/members",
  "/members/new",
  "/members/:id",
  "/chamadas",
  "/escala",
  "/relatorios",
  "/aluno",
  "/responsavel",
] as const;

export type RoutePattern = (typeof ROUTE_PATTERNS)[number];

export interface RouteMatch {
  pattern: RoutePattern;
  params: Record<string, string>;
}

function splitPath(path: string): string[] {
  return path.split("/").filter(Boolean);
}

/** Casa `pathname` (já relativo ao base-path) com um padrão. Rotas estáticas vencem as dinâmicas. */
export function matchRoute(pathname: string): RouteMatch | null {
  const segments = splitPath(pathname);
  const candidates = [...ROUTE_PATTERNS].sort(
    (a, b) => Number(a.includes(":")) - Number(b.includes(":")),
  );
  for (const pattern of candidates) {
    const parts = splitPath(pattern);
    if (parts.length !== segments.length) continue;
    const params: Record<string, string> = {};
    const ok = parts.every((part, i) => {
      if (part.startsWith(":")) {
        params[part.slice(1)] = decodeURIComponent(segments[i]);
        return true;
      }
      return part === segments[i];
    });
    if (ok) return { pattern, params };
  }
  return null;
}

/* ========================================================================
 * Contexto de navegação
 * ====================================================================== */

export interface NavigationContextValue {
  /** Caminho atual relativo ao `basePath` (sempre começa com "/"). */
  pathname: string;
  /** Parâmetros da rota atual (ex.: `{ id: "1" }`). */
  params: Record<string, string>;
  /** Prefixo aplicado às URLs do navegador (ex.: "/sundayschool"). Vazio = raiz. */
  basePath: string;
  /** `true` quando montado dentro do Shell: oculta Sidebar/MobileNav/Header. */
  embedded: boolean;
  push: (href: string) => void;
  replace: (href: string) => void;
  back: () => void;
}

export const NavigationContext = createContext<NavigationContextValue | null>(null);

function useNavigationContext(): NavigationContextValue {
  const ctx = useContext(NavigationContext);
  if (!ctx) {
    throw new Error("Navegação indisponível: envolva a árvore em <NavigationProvider> ou <NextNavigationProvider>.");
  }
  return ctx;
}

/** Caminho atual relativo ao base-path (equivalente a `usePathname`). */
export function usePathname(): string {
  return useNavigationContext().pathname;
}

/** Parâmetros da rota atual (equivalente a `useParams`). */
export function useParams<T extends Record<string, string> = Record<string, string>>(): T {
  return useNavigationContext().params as T;
}

/** Navegação imperativa (equivalente a `useRouter`). */
export function useRouter(): Pick<NavigationContextValue, "push" | "replace" | "back"> {
  const { push, replace, back } = useNavigationContext();
  return useMemo(() => ({ push, replace, back }), [push, replace, back]);
}

/** Flag de modo embutido (Shell). */
export function useEmbedded(): boolean {
  return useNavigationContext().embedded;
}

/* ========================================================================
 * Utilitários de base-path
 * ====================================================================== */

/** Normaliza o base-path: "" | "/x" | "/x/y" (sem barra final). */
export function normalizeBasePath(basePath: string | null | undefined): string {
  const trimmed = (basePath ?? "").trim();
  if (!trimmed || trimmed === "/") return "";
  return "/" + trimmed.replace(/^\/+|\/+$/g, "");
}

/** Normaliza um caminho interno: garante "/" inicial e remove query/hash. */
export function normalizeRoute(route: string | null | undefined): string {
  const raw = (route ?? "").split(/[?#]/)[0].trim();
  if (!raw) return "/";
  const path = raw.startsWith("/") ? raw : "/" + raw;
  return path.length > 1 ? path.replace(/\/+$/, "") : path;
}

/** Remove o base-path de um `window.location.pathname`; `null` se estiver fora dele. */
export function stripBasePath(pathname: string, basePath: string): string | null {
  if (!basePath) return normalizeRoute(pathname);
  if (pathname === basePath) return "/";
  if (pathname.startsWith(basePath + "/")) return normalizeRoute(pathname.slice(basePath.length));
  return null;
}

/** URL pública de um caminho interno: `basePath + href`. */
export function withBasePath(basePath: string, href: string): string {
  if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith("//")) return href;
  const path = href.startsWith("/") ? href : "/" + href;
  return path === "/" ? basePath || "/" : basePath + path;
}

/* ========================================================================
 * NavigationProvider — History API (Web Component / micro-frontend)
 * ====================================================================== */

interface NavigationProviderProps {
  /** Prefixo de URL (atributo `base-path`). */
  basePath?: string;
  /** Rota inicial / deep link (atributo `route`). Mudanças posteriores navegam sem alterar a URL do host. */
  route?: string;
  embedded?: boolean;
  children: ReactNode;
}

function readInitialPath(basePath: string, route: string | undefined): string {
  if (route) return normalizeRoute(route);
  if (typeof window === "undefined") return "/";
  return stripBasePath(window.location.pathname, basePath) ?? "/";
}

export function NavigationProvider({ basePath: basePathProp, route, embedded = false, children }: NavigationProviderProps) {
  const basePath = normalizeBasePath(basePathProp);
  const [pathname, setPathname] = useState(() => readInitialPath(basePath, route));

  // Atributo `route` alterado pelo host: navega internamente (o host é dono da URL).
  const [prevRoute, setPrevRoute] = useState(route);
  if (route !== prevRoute) {
    setPrevRoute(route);
    if (route) setPathname(normalizeRoute(route));
  }

  // Botões Voltar/Avançar do navegador.
  useEffect(() => {
    function onPopState() {
      const next = stripBasePath(window.location.pathname, basePath);
      if (next !== null) setPathname(next);
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [basePath]);

  const go = useCallback(
    (href: string, mode: "push" | "replace") => {
      const path = normalizeRoute(href);
      const url = withBasePath(basePath, path);
      // Preserva `history.state` do host (ex.: Next.js do Shell).
      if (mode === "push") window.history.pushState(window.history.state, "", url);
      else window.history.replaceState(window.history.state, "", url);
      setPathname(path);
    },
    [basePath],
  );

  const value = useMemo<NavigationContextValue>(
    () => ({
      pathname,
      params: matchRoute(pathname)?.params ?? {},
      basePath,
      embedded,
      push: (href) => go(href, "push"),
      replace: (href) => go(href, "replace"),
      back: () => window.history.back(),
    }),
    [pathname, basePath, embedded, go],
  );

  return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>;
}

/* ========================================================================
 * AppLink — substitui next/link
 * ====================================================================== */

type AppLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  replace?: boolean;
};

export function AppLink({ href, replace, onClick, children, ...rest }: AppLinkProps) {
  const { basePath, push, replace: replaceRoute } = useNavigationContext();
  const external = /^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith("//");

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented || external) return;
    // Deixa o navegador tratar abrir em nova aba/janela e downloads.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (rest.target && rest.target !== "_self") return;
    event.preventDefault();
    (replace ? replaceRoute : push)(href);
  }

  return (
    <a {...rest} href={external ? href : withBasePath(basePath, href)} onClick={handleClick}>
      {children}
    </a>
  );
}
