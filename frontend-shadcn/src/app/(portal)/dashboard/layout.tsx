import { SidebarProvider } from "@/components/ui/sidebar";
import { ScrollArea } from "@/components/ui/scroll-area";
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
        <main className="flex flex-col flex-1 h-screen">
          <AppNavbar />
          <ScrollArea className="flex-1 overflow-auto">
            <div className="py-6">{children}</div>
          </ScrollArea>
        </main>
      </SidebarProvider>
    </PrivateRoute>
  );
}
