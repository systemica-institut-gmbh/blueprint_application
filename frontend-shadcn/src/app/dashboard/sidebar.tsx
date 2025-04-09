"use client";

import {
  Home,
  Settings,
  Package,
  ReceiptText,
  NotebookPen,
} from "lucide-react";
import { AppSidebar } from "@/components/sidebar/app-sidebar";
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

export default function Sidebar() {
  return (
    <>
      <AppSidebar
        logo={<H2>Blueprint</H2>}
        logoMobile={<H2>BP</H2>}
        groups={groups}
      />
    </>
  );
}
