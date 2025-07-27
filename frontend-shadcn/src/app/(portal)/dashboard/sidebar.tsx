"use client";

import {
  Home,
  Package,
  NotebookPen,
  Settings,
  Tickets,
  Users,
  FileText,
  Headset,
} from "lucide-react";
import { RiRefund2Line } from "react-icons/ri";
import { AppSidebar } from "@/components/portal/sidebar/sidebar";
import Image from "next/image";
import { BillingProfileStatusEnum } from "@blueprint/shared/interfaces/billingProfile/billingProfileInterface";

const groups = [
  {
    title: "Main",
    roles: [-1],
    items: [
      {
        title: "Dashboard",
        url: "/dashboard",
        icon: Home,
        paths: ["/dashboard"],
        roles: [-1],
      },
    ],
  },
  {
    title: "Platform",
    roles: [-1],
    items: [
      {
        title: "Products",
        icon: Package,
        url: "/dashboard/products",
        paths: ["/dashboard/products"],
        roles: [1, 2],
      },
      {
        title: "Coupons",
        icon: Tickets,
        url: "/dashboard/coupons",
        paths: ["/dashboard/coupons"],
        roles: [1, 2],
      },
      {
        title: "Billing",
        icon: Package,
        url: "/dashboard/billing",
        paths: ["/dashboard/billing"],
        roles: [-1],
        subItems: [
          {
            title: "Running",
            url: `?status=${BillingProfileStatusEnum.ACTIVE}&status=${BillingProfileStatusEnum.PENDING}&status=${BillingProfileStatusEnum.HOLD}`,
            paths: [
              `/dashboard/billing?status=${BillingProfileStatusEnum.ACTIVE}&status=${BillingProfileStatusEnum.PENDING}&status=${BillingProfileStatusEnum.HOLD}`,
            ],
            roles: [-1],
          },
          {
            title: "Cancelled",
            url: `?status=${BillingProfileStatusEnum.CANCELLED}`,
            paths: [
              `/dashboard/billing?status=${BillingProfileStatusEnum.CANCELLED}`,
            ],
            roles: [-1],
          },
        ],
      },
      {
        title: "Plans",
        icon: Package,
        url: "/dashboard/plans",
        paths: ["/dashboard/plans"],
        roles: [-1],
      },
      {
        title: "Invoices",
        icon: FileText,
        url: "/dashboard/invoices",
        paths: ["/dashboard/invoices"],
        roles: [1, 2, 5, 6],
      },
      {
        title: "Users",
        icon: Users,
        url: "/dashboard/users",
        paths: ["/dashboard/users"],
        roles: [1, 2, 5, 6],
      },
      {
        title: "Refunds",
        icon: RiRefund2Line,
        url: "/dashboard/refunds",
        paths: ["/dashboard/refunds"],
        roles: [1, 2, 5, 6],
      },
      {
        title: "Appointments",
        icon: NotebookPen,
        url: "/dashboard/appointments",
        paths: ["/dashboard/appointments/add", "/dashboard/appointments"],
        roles: [-1],
        subItems: [
          {
            title: "Add",
            url: "/add",
            paths: ["/dashboard/appointments/add"],
            roles: [1],
          },
          {
            title: "List",
            url: "",
            paths: ["/dashboard/appointments"],
            roles: [-1],
          },
        ],
      },
    ],
  },
  {
    title: "Account",
    roles: [-1],
    items: [
      {
        title: "Settings",
        icon: Settings,
        url: "/dashboard/settings",
        paths: ["/dashboard/settings"],
        roles: [-1],
        subItems: [
          {
            title: "Details",
            url: "?tab=Details",
            paths: ["/dashboard/settings/details"],
            roles: [-1],
          },
          {
            title: "Security",
            url: "?tab=Security",
            paths: ["/dashboard/settings/security"],
            roles: [-1],
          },
        ],
      },
      {
        title: "Support",
        icon: Headset,
        url: "/dashboard/support",
        paths: ["/dashboard/support"],
        roles: [-1],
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
            height={32}
            width={32}
          />
        }
        groups={groups}
      />
    </>
  );
}
