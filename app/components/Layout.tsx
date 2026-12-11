"use client";

import { Suspense } from "react";
import Sidebar from "./Sidebar";
import MobileNav from "./MobileNav";
import Header from "./Header";
import { useEmbedded } from "@/app/lib/navigation";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const embedded = useEmbedded();

  // Dentro do Shell: só o conteúdo de negócio; a navegação global é do host.
  if (embedded) {
    return (
      <main className="min-w-0">
        <div className="max-w-[1120px] mx-auto px-lg py-xl lg:px-2xl lg:py-xl flex flex-col gap-xl">
          {children}
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-[1024px] flex flex-col lg:flex-row">
      <Suspense fallback={<div className="hidden lg:block lg:w-60 lg:shrink-0" />}>
        <Sidebar />
      </Suspense>

      <main className="flex-1 min-w-0 pb-24 lg:pb-xl">
        <Header />
        <div className="max-w-[1120px] mx-auto px-lg py-xl lg:px-2xl lg:py-xl flex flex-col gap-xl">
          {children}
        </div>
      </main>

      <Suspense>
        <MobileNav />
      </Suspense>
    </div>
  );
}
