import { AppHeader } from "@/components/layout/app-header";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { AuthGuard } from "@/components/layout/auth-guard";

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function HomeLayout({ children }: MainLayoutProps) {
  return (
    <AuthGuard>
      <AppSidebar />
      <main className="flex-1 layout-main">
        <AppHeader />
        <div className="p-4">{children}</div>
      </main>
    </AuthGuard>
  );
}
