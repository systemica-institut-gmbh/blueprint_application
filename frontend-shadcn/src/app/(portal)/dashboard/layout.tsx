import { SidebarProvider } from "@/components/ui/sidebar";
import AppNavbar from "@/components/portal/header/navbar";
import Sidebar from "./sidebar";
import PrivateRoute from "@/components/portal/private-route/private-route";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <PrivateRoute>
      <SidebarProvider>
        <Sidebar />
        <main className="flex flex-col w-full md:w-[calc(100%-var(--sidebar-width))] h-screen">
          <AppNavbar />
          <div className="pb-6">{children}</div>
        </main>
      </SidebarProvider>
    </PrivateRoute>
  );
}
