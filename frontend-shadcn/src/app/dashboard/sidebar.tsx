"use client";

import {
  Home,
  Settings,
  Package,
  ReceiptText,
  NotebookPen,
} from "lucide-react";
import { AppSidebar } from "@/components/app/sidebar/sidebar";
import H2 from "@/components/web/typography/h2";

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
        title: "Coupons",
        icon: Package,
        url: "/dashboard/coupon",
        paths: ["/dashboard/coupon"],
      },
      {
        title: "Billing",
        icon: Package,
        url: "/dashboard/billing",
        paths: ["/dashboard/billing"],
      },
      {
        title: "Plans",
        icon: Package,
        url: "/dashboard/plans",
        paths: ["/dashboard/plans"],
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
            url: "/add",
            paths: ["/dashboard/appointments/add"],
          },
          {
            title: "List",
            url: "",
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
