import { Suspense } from "react";
import Layout from "@/app/components/Layout";
import { NextNavigationProvider } from "@/app/lib/next-navigation";

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <Suspense>
      <NextNavigationProvider>
        <Layout>{children}</Layout>
      </NextNavigationProvider>
    </Suspense>
  );
}
