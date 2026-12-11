"use client";

import { useMemo, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { matchRoute, NavigationContext, type NavigationContextValue } from "./navigation";

/**
 * Provider do modo standalone (`npm run dev` / `next build`): alimenta o mesmo
 * contexto do Web Component usando o App Router do Next.js.
 * Os parâmetros vêm do matcher compartilhado (evita `useParams` e seu Suspense).
 */
export function NextNavigationProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const value = useMemo<NavigationContextValue>(
    () => ({
      pathname,
      params: matchRoute(pathname)?.params ?? {},
      basePath: "",
      embedded: false,
      push: (href) => router.push(href),
      replace: (href) => router.replace(href),
      back: () => router.back(),
    }),
    [pathname, router],
  );

  return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>;
}
