import { Sidebar } from "@/components/layouts/sidebar";
import { Header } from "@/components/layouts/header";

interface BookingManagementLayoutProps {
  children: React.ReactNode;
}

export default function BookingManagementLayout({ children }: BookingManagementLayoutProps) {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar className="bg-white shadow-sm border-r border-gray-200" />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}