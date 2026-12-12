import type { ComponentType } from "react";
import { matchRoute, usePathname, type RoutePattern } from "@/app/lib/navigation";
import HomePage from "@/app/(main)/page";
import RoomDetailPage from "@/app/(main)/rooms/[id]/page";
import MembersPage from "@/app/(main)/members/page";
import NewMemberPage from "@/app/(main)/members/new/page";
import MemberDetailPage from "@/app/(main)/members/[id]/page";
import StudentPage from "@/app/(main)/aluno/page";
import GuardianPage from "@/app/(main)/responsavel/page";

function ComingSoon() {
  return (
    <p className="font-body text-body-md text-light-muted dark:text-dark-muted">
      Esta tela ainda não está disponível.
    </p>
  );
}

function NotFound() {
  return (
    <p className="font-body text-body-md text-light-muted dark:text-dark-muted">
      Página não encontrada.
    </p>
  );
}

/** Tela de cada padrão de rota. /chamadas, /escala e /relatorios ainda não aparecem no Web Component. */
const screens: Record<RoutePattern, ComponentType> = {
  "/": HomePage,
  "/rooms/:id": RoomDetailPage,
  "/members": MembersPage,
  "/members/new": NewMemberPage,
  "/members/:id": MemberDetailPage,
  "/chamadas": ComingSoon,
  "/escala": ComingSoon,
  "/relatorios": ComingSoon,
  "/aluno": StudentPage,
  "/responsavel": GuardianPage,
};

/** Renderiza a tela correspondente ao caminho atual do NavigationProvider. */
export function WcRouter() {
  const pathname = usePathname();
  const match = matchRoute(pathname);
  const Screen = match ? screens[match.pattern] : NotFound;
  return <Screen />;
}
