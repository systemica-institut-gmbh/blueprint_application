"use client";

import {
  Home,
  // Settings,
  Package,
  ReceiptText,
  NotebookPen,
  Settings,
} from "lucide-react";
import { AppSidebar } from "@/components/portal/sidebar/sidebar";
import H1 from "@/components/portal/typography/h1";
import Image from "next/image";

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
        subItems: [
          {
            title: "Details",
            url: "?tab=Details",
            paths: ["/dashboard/settings/details"],
          },
          {
            title: "Security",
            url: "?tab=Security",
            paths: ["/dashboard/settings/security"],
          },
        ],
      },
    ],
  },
];

export default function Sidebar() {
  return (
    <>
      <AppSidebar
        logo={
          <Image
            src="/assets/images/logo.svg"
            alt="Logo"
            height={60}
            width={120}
          />
        }
        logoMobile={
          <Image
            src="/assets/images/logo-sm.svg"
            className="mx-auto"
            alt="Logo"
            height={28}
            width={28}
          />
        }
        groups={groups}
      />
    </>
  );
}
