import Layout from "@/app/components/Layout";

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  return <Layout>{children}</Layout>;
}
