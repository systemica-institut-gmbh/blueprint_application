import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import AppNavbar from "@/components/sidebar/app-navbar";
import Sidebar from "./sidebar";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <SidebarProvider>
        <Sidebar />
        <SidebarInset>
          <main className="flex flex-col flex-1">
            <AppNavbar />
            <div className="flex-1 p-6 m-2 lg:m-0">{children}</div>
          </main>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}
