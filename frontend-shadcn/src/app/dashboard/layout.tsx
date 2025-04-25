import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import AppNavbar from "@/components/header/app-navbar";
import Sidebar from "./sidebar";
import PrivateRoute from "@/components/privateRoute/privateRoute";
import { AuthProvider } from "@/contexts/Auth.context";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <PrivateRoute>
      <SidebarProvider>
        <Sidebar />
        <SidebarInset>
          <AuthProvider>
            <main className="flex flex-col flex-1">
              <AppNavbar />
              <div className="flex-1 py-6 m-2 lg:m-0">{children}</div>
            </main>
          </AuthProvider>
        </SidebarInset>
      </SidebarProvider>
    </PrivateRoute>
  );
}
