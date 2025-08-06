import { Sidebar } from "./sidebar";
import { Header } from "./header";

interface DashboardLayoutProps {
  children: React.ReactNode;
  title?: string | undefined;
}

export function DashboardLayout({ children, title }: DashboardLayoutProps) {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar className="bg-white shadow-sm border-r border-gray-200" />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header title={title} />
        <main className="main-content flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}