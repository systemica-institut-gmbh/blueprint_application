"use client";

import {
  Home,
  Settings,
  Package,
  ReceiptText,
  NotebookPen,
} from "lucide-react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/sidebar/app-sidebar";
import AppNavbar from "@/components/sidebar/app-navbar";
import H2 from "@/components/typography/h2";

const groups = [
  {
    title: "Main",
    items: [
      {
        title: "Dashboard",
        url: "/dashboard",
        icon: Home,
        paths: ["/dashboard"],
      },
    ],
  },
  {
    title: "Platform",
    items: [
      {
        title: "Products",
        icon: Package,
        url: "/dashboard/products",
        paths: ["/dashboard/products"],
      },
      {
        title: "Tickets",
        icon: ReceiptText,
        url: "/dashboard/tickets",
        paths: ["/dashboard/tickets"],
      },
      {
        title: "Appointments",
        icon: NotebookPen,
        url: "/dashboard/appointments",
        paths: ["/dashboard/appointments/add", "/dashboard/appointments"],
        subItems: [
          {
            title: "Add",
            url: "/dashboard/appointments/add",
            paths: ["/dashboard/appointments/add"],
          },
          {
            title: "List",
            url: "/dashboard/appointments",
            paths: ["/dashboard/appointments"],
          },
        ],
      },
    ],
  },
  {
    title: "Account",
    items: [
      {
        title: "Settings",
        icon: Settings,
        url: "/dashboard/settings",
        paths: ["/dashboard/settings"],
      },
    ],
  },
];

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <SidebarProvider>
        <AppSidebar
          logo={<H2>Blueprint</H2>}
          logoMobile={<H2>BP</H2>}
          groups={groups}
        />
        <SidebarInset>
          <main className="flex flex-col flex-1">
            <AppNavbar />
            <div className="flex-1 p-6 m-2 lg:m-0">
              {children}
            </div>
          </main>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}
