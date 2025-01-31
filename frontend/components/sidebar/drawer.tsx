import ButtonIcon from "@blueprint/frontend/components/button/buttonIcon";
import { Grid } from "@mui/material";
import {
  CalendarIcon,
  LogoutIcon,
  ProductIcon,
  SettingsIcon,
  UserIcon,
} from "@blueprint/frontend/components/icons/icons";
import { themeColors } from "constants/colorCodes";
import { AuthContext } from "context/auth.context";
import { CMSContext } from "context/cms.context";
import { useRouter } from "next/router";
import { useContext, useState } from "react";
import { TicketContext } from "../../context/ticket.context";
import { useEffect } from "react";

/**
 * SidebarDrawer component renders a sidebar with navigation options and user profile information.
 * @returns {JSX.Element} The rendered SidebarDrawer component.
 */
const SidebarDrawer = () => {
  // Router instance for navigation
  const router = useRouter();

  // State to manage the hover state of sidebar items
  const [itemHover, setItemHover] = useState<string>("");

  // Contexts for CMS and authentication
  const { dispatch: CMSDispatch } = useContext(CMSContext) || {
    dispatch: () => {},
  };
  const { dispatch: TicketDispatch, state: TicketState } = useContext(
    TicketContext
  ) || {
    dispatch: () => {},
    state: {
      totalTicketsByStatus: {
        total: 0,
        open: 0,
        inProgress: 0,
        followUp: 0,
        archived: 0,
        closed: 0,
      },
      ownersTicketsByStatus: {
        total: 0,
        open: 0,
        inProgress: 0,
        followUp: 0,
        archived: 0,
        closed: 0,
      },
      loading: true,
      error: null,
    },
  };

  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: null, roleData: null },
  };
  const [dropdown, setDropdown] = useState<string[]>([]);

  // Destructure user data from the authentication state
  const { vorname, nachname } = AuthState?.userData as {
    vorname: string;
    nachname: string;
  };
  const roleData = AuthState?.roleData;
  const userId = "";

  /**
   * Get user initials or role name if user data is not available.
   * @returns {string} The initials or role name.
   */
  const getInitials = () => {
    return vorname && nachname
      ? (vorname.charAt(0).toUpperCase() || "") +
          (nachname.charAt(0).toUpperCase() || "")
      : roleData?.roleName?.charAt(0)?.toUpperCase() || "";
  };

  useEffect(() => {
    const currentPath = router.asPath;

    // Check if current path matches the path for "Meine Tickets"
    if (currentPath === "/app/tickets/my") {
      handleDropDown("/app/tickets/my");
    } else if (currentPath === "/app/tickets") {
      handleDropDown("/app/tickets");
    }
    // You can add more conditions for other paths if needed
  }, [router.asPath]);

  // Sidebar options with their respective configurations
  const sidebarOptions = [
    {
      icon: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="dashboard"
        >
          <path
            d="M20.25 20.2501V10.8319C20.25 10.7274 20.2282 10.624 20.1859 10.5284C20.1436 10.4329 20.0818 10.3472 20.0045 10.2769L12.504 3.45799C12.3659 3.33248 12.186 3.26293 11.9995 3.26294C11.8129 3.26295 11.633 3.3325 11.4949 3.45803L3.99545 10.2769C3.91814 10.3472 3.85637 10.4329 3.8141 10.5284C3.77183 10.624 3.75 10.7273 3.75 10.8318V20.2501"
            stroke={
              router.asPath.startsWith("/app/dashboard") ||
              itemHover === "Übersicht"
                ? themeColors?.activeMenuTxt
                : themeColors?.color0E0E0E
            }
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.249 20.2493V14.9993C14.249 14.8004 14.17 14.6096 14.0294 14.4689C13.8887 14.3283 13.6979 14.2493 13.499 14.2493H10.499C10.3001 14.2493 10.1093 14.3283 9.96869 14.4689C9.82804 14.6096 9.74902 14.8004 9.74902 14.9993V20.2493"
            stroke={
              router.asPath.startsWith("/app/dashboard") ||
              itemHover === "Übersicht"
                ? themeColors?.activeMenuTxt
                : themeColors?.colorD91A32
            }
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      text: "Übersicht",
      plusIcon: false,
      onClick: () => {
        router.push("/app/dashboard");
      },
      iconRedirect: () => {
        return false;
      },
      allowedRoles: [1, 2, 3], // Admin, Super Admin and user can access
      separator: "",
      path: ["/app/dashboard"],
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M22 12H16L14 15H10L8 12H2"
            stroke={
              router.asPath.startsWith("/app/cms") || itemHover === "Webadmin"
                ? themeColors?.activeMenuTxt
                : themeColors?.colorD91A32
            }
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5.45 5.11L2 12V18C2 18.5304 2.21071 19.0391 2.58579 19.4142C2.96086 19.7893 3.46957 20 4 20H20C20.5304 20 21.0391 19.7893 21.4142 19.4142C21.7893 19.0391 22 18.5304 22 18V12L18.55 5.11C18.3844 4.77679 18.1292 4.49637 17.813 4.30028C17.4967 4.10419 17.1321 4.0002 16.76 4H7.24C6.86792 4.0002 6.50326 4.10419 6.18704 4.30028C5.87083 4.49637 5.61558 4.77679 5.45 5.11V5.11Z"
            stroke={
              router.asPath.startsWith("/app/cms") || itemHover === "Webadmin"
                ? themeColors?.activeMenuTxt
                : themeColors?.color0E0E0E
            }
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      text: "Webadmin",
      plusIcon: true,
      onClick: () => {
        CMSDispatch({
          type: "REMOVE_PAGE_DATA",
        });
        CMSDispatch({
          type: "IS_PAGE_SET_OR_KIT",
          payload: { isPageSetOrKit: true },
        });
        router.push("/app/cms");
      },
      iconRedirect: () => {
        return router.push("/app/cms/kit");
      },
      allowedRoles: [1, 2], // Admin and Super Admin can access
      separator: "",
      path: ["/app/cms", "/app/cms/kit"],
    },
    {
      icon: (
        <SettingsIcon
          width="24"
          height="24"
          className="user-settings cursor-pointer"
          color={
            router.asPath.startsWith("/app/user-settings") ||
            itemHover === "Kontoeinstellungen"
              ? themeColors?.activeMenuTxt
              : themeColors?.color0E0E0E
          }
        />
      ),
      text: "Kontoeinstellungen",
      plusIcon: false,
      onClick: () => {
        router.push("/app/user-settings");
      },
      iconRedirect: () => {
        return false;
      },
      allowedRoles: [1, 2, 3], // Super admin, Admin and user can access
      separator: "Konto",
      path: [
        "/app/user-settings",
        "/app/user-settings/kontakdaten",
        "/app/user-settings/change-login",
        "/app/user-settings/2fa",
      ],
    },
    {
      icon: (
        <ProductIcon
          width="24"
          height="24"
          className="products cursor-pointer"
          color={
            router.asPath.startsWith("/app/products") ||
            itemHover === "Products"
              ? themeColors?.activeMenuTxt
              : themeColors?.color0E0E0E
          }
        />
      ),
      text: "Products",
      plusIcon: true,
      onClick: () => {
        router.push("/app/products");
      },
      iconRedirect: () => {
        return router.push("/app/products/add");
      },
      allowedRoles: [1, 2, 3], // Super admin, Admin and user can access
      separator: "Products",
      path: ["/app/products", "/app/products/add"],
    },
    {
      icon: (
        <CalendarIcon
          color={
            router.asPath.startsWith("/app/scheduling") ||
            itemHover === "Terminplanung"
              ? themeColors?.activeMenuTxt
              : themeColors?.color0E0E0E
          }
        />
      ),
      text: "Terminplanung",
      plusIcon: true,
      iconRedirect: () => {
        return router.push("/app/scheduling/services/add");
      },
      onClick: () => {
        router.push({
          pathname: "/app/scheduling/calendar",
        });
      },
      allowedRoles: [1, 2, 3], // Super admin, Admin & User can access
      separator: "Terminplanung",
      path: [
        "/app/scheduling/settings",
        "/app/scheduling/services",
        "/app/scheduling/services/add",
        "/app/scheduling/calendar",
        "/app/scheduling/weeklyPlan",
      ],
    },
    {
      icon: (
        <UserIcon
          color={
            router.asPath.startsWith("/app/external-user") ||
            itemHover === "Klient:innen"
              ? themeColors?.activeMenuTxt
              : themeColors?.color0E0E0E
          }
        />
      ),
      text: "Klient:innen",
      plusIcon: true,
      iconRedirect: () => {
        return router.push("/app/external-user/add");
      },
      onClick: () => {
        router.push({
          pathname: "/app/external-user",
        });
      },
      allowedRoles: [1, 2, 3], // Super admin, Admin & User can access
      path: [
        "/app/external-user",
        "/app/external-user/add",
        "/app/external-user/edit/*",
      ],
    },
    {
      icon: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16.5 12H21C21.1989 12 21.3897 12.079 21.5303 12.2197C21.671 12.3603 21.75 12.5511 21.75 12.75V18.75C21.75 18.9489 21.671 19.1397 21.5303 19.2803C21.3897 19.421 21.1989 19.5 21 19.5H3C2.80109 19.5 2.61032 19.421 2.46967 19.2803C2.32902 19.1397 2.25 18.9489 2.25 18.75V12.75C2.25 12.5511 2.32902 12.3603 2.46967 12.2197C2.61032 12.079 2.80109 12 3 12H7.5"
            stroke={
              router.asPath === "/app/tickets/time-evaluation" ||
              itemHover === "Zeitauswertung"
                ? themeColors?.activeMenuTxt
                : themeColors?.FilledInputBorderBottomColor
            }
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 2.25V12"
            stroke={
              router.asPath === "/app/tickets/time-evaluation" ||
              itemHover === "Zeitauswertung"
                ? themeColors?.activeMenuTxt
                : themeColors?.colorD91A32
            }
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 7.5L12 12L16.5 7.5"
            stroke={
              router.asPath === "/app/tickets/time-evaluation" ||
              itemHover === "Zeitauswertung"
                ? themeColors?.activeMenuTxt
                : themeColors?.colorD91A32
            }
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17.625 16.875C18.2463 16.875 18.75 16.3713 18.75 15.75C18.75 15.1287 18.2463 14.625 17.625 14.625C17.0037 14.625 16.5 15.1287 16.5 15.75C16.5 16.3713 17.0037 16.875 17.625 16.875Z"
            fill={
              router.asPath === "/app/tickets/time-evaluation" ||
              itemHover === "Zeitauswertung"
                ? themeColors?.activeMenuTxt
                : themeColors?.colorD91A32
            }
          />
        </svg>
      ),
      text: "Zeitauswertung",
      onClick: () => {
        router.push("/app/tickets/time-evaluation");
      },
      iconRedirect: () => {
        return false;
      },
      allowedRoles: [2, 5], // Super admin, Admin and user can access
      separator: "Tickets",
      path: ["/app/tickets/time-evaluation"],
    },
    {
      icon: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10.3628 12L3.23047 18.538"
            stroke={
              router.asPath === "/app/tickets/create-ticket" ||
              itemHover === "Tickets"
                ? themeColors?.activeMenuTxt
                : themeColors?.FilledInputBorderBottomColor
            }
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20.7692 18.5381L13.6367 12"
            stroke={
              router.asPath === "/app/tickets/create-ticket" ||
              itemHover === "Tickets"
                ? themeColors?.activeMenuTxt
                : themeColors?.FilledInputBorderBottomColor
            }
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21 5.25L12 13.5L3 5.25"
            stroke={
              router.asPath === "/app/tickets/create-ticket" ||
              itemHover === "Tickets"
                ? themeColors?.activeMenuTxt
                : themeColors?.FilledInputBorderBottomColor
            }
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 5.25H21V18C21 18.1989 20.921 18.3897 20.7803 18.5303C20.6397 18.671 20.4489 18.75 20.25 18.75H3.75C3.55109 18.75 3.36032 18.671 3.21967 18.5303C3.07902 18.3897 3 18.1989 3 18V5.25Z"
            stroke={
              router.asPath === "/app/tickets/create-ticket" ||
              itemHover === "Tickets"
                ? themeColors?.activeMenuTxt
                : themeColors?.FilledInputBorderBottomColor
            }
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      text: "Tickets",
      plusIcon: false,
      onClick: () => {
        router.push("/app/tickets/create-ticket");
      },
      iconRedirect: () => {
        return false;
      },
      allowedRoles: [1, 2, 3], // Super admin, Admin and user can access
      path: ["/app/tickets/create-ticket"],
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M22 12H16L14 15H10L8 12H2"
            stroke={
              router.asPath === "/app/tickets" ||
              router.asPath.includes("/app/tickets?") ||
              itemHover === "Alle Tickets"
                ? themeColors?.activeMenuTxt
                : themeColors?.colorD91A32
            }
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5.45 5.11L2 12V18C2 18.5304 2.21071 19.0391 2.58579 19.4142C2.96086 19.7893 3.46957 20 4 20H20C20.5304 20 21.0391 19.7893 21.4142 19.4142C21.7893 19.0391 22 18.5304 22 18V12L18.55 5.11C18.3844 4.77679 18.1292 4.49637 17.813 4.30028C17.4967 4.10419 17.1321 4.0002 16.76 4H7.24C6.86792 4.0002 6.50326 4.10419 6.18704 4.30028C5.87083 4.49637 5.61558 4.77679 5.45 5.11V5.11Z"
            stroke={
              router.asPath === "/app/tickets" ||
              router.asPath.includes("/app/tickets?") ||
              itemHover === "Alle Tickets"
                ? themeColors?.activeMenuTxt
                : themeColors?.color0E0E0E
            }
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      text: "Alle Tickets",
      subOptionOpen: router.asPath === "/app/tickets",
      dropDownIcon: true,
      subOptions: [
        {
          text: "Offen",
          path: "/app/tickets?status=open",
          notification: TicketState.totalTicketsByStatus?.open || "0",
          // indicator: 10,
          indicatorColor: themeColors?.colorD91A32,
          onClick: () => {
            router.push({
              pathname: "/app/tickets",
              query: { status: "open" },
            });
          },
        },
        {
          text: "In Bearbeitung",
          notification: TicketState.totalTicketsByStatus?.inProgress || "0",
          path: "/app/tickets?status=in_progress",
          // indicator: 10,
          indicatorColor: themeColors?.colorD91A32,
          onClick: () => {
            router.push({
              pathname: "/app/tickets",
              query: { status: "in_progress" },
            });
          },
        },
        {
          text: "Wiedervorlage",
          notification: TicketState.totalTicketsByStatus?.followUp || "0",
          path: "/app/tickets?status=follow_up",
          // indicator: 10,
          indicatorColor: themeColors?.colorD91A32,
          onClick: () => {
            router.push({
              pathname: "/app/tickets",
              query: { status: "follow_up" },
            });
          },
        },
        {
          text: "Geschlossen",
          notification: TicketState.totalTicketsByStatus?.closed || "0",
          path: "/app/tickets?status=closed",
          // indicator: 10,
          indicatorColor: themeColors?.colorD91A32,
          onClick: () => {
            router.push({
              pathname: "/app/tickets",
              query: { status: "closed" },
            });
          },
        },
        {
          text: "Archiviert",
          notification: TicketState.totalTicketsByStatus?.archived || "0",
          path: "/app/tickets?status=archived",
          // indicator: 10,
          indicatorColor: themeColors?.colorD91A32,
          onClick: () => {
            router.push({
              pathname: "/app/tickets",
              query: { status: "archived" },
            });
          },
        },
        {
          text: "Zur Besprechung",
          notification: TicketState.totalTicketsByStatus?.discussion || "0",
          path: "/app/tickets?status=discussion",
          // indicator: 10,
          indicatorColor: themeColors?.colorD91A32,
          onClick: () => {
            router.push({
              pathname: "/app/tickets",
              query: { status: "discussion" },
            });
          },
        },
      ],
      plusIcon: true,
      onClick: (e: React.MouseEvent<HTMLElement>) => {
        const target = e.currentTarget as HTMLDivElement;
        const parent = target.parentElement as HTMLDivElement;
        const dropdown = parent.lastElementChild as HTMLUListElement;
        console.log(target.dataset.dropdown);
        router.push("/app/tickets");
      },
      iconRedirect: () => {
        return router.push("/app/tickets/create-ticket");
      },
      allowedRoles: [1, 2, 3], // Super admin, Admin & User can access
      // separator: "Konto",
      path: [
        "/app/tickets",
        "/app/tickets?status=open",
        "/app/tickets?status=in_progress",
        "/app/tickets?status=follow_up",
        "/app/tickets?status=closed",
        "/app/tickets?status=archived",
        "/app/tickets?status=discussion",
      ],
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M22 12H16L14 15H10L8 12H2"
            stroke={
              router.asPath === "/app/tickets/my" ||
              router.asPath.includes("/app/tickets/my?") ||
              itemHover === "Meine Tickets"
                ? themeColors?.activeMenuTxt
                : themeColors?.colorD91A32
            }
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5.45 5.11L2 12V18C2 18.5304 2.21071 19.0391 2.58579 19.4142C2.96086 19.7893 3.46957 20 4 20H20C20.5304 20 21.0391 19.7893 21.4142 19.4142C21.7893 19.0391 22 18.5304 22 18V12L18.55 5.11C18.3844 4.77679 18.1292 4.49637 17.813 4.30028C17.4967 4.10419 17.1321 4.0002 16.76 4H7.24C6.86792 4.0002 6.50326 4.10419 6.18704 4.30028C5.87083 4.49637 5.61558 4.77679 5.45 5.11V5.11Z"
            stroke={
              router.asPath === "/app/tickets/my" ||
              router.asPath.includes("/app/tickets/my?") ||
              itemHover === "Meine Tickets"
                ? themeColors?.activeMenuTxt
                : themeColors?.color0E0E0E
            }
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      dropDownIcon: true,
      text: "Meine Tickets",
      subOptionOpen: router.asPath === "/app/tickets/my",
      subOptions: [
        {
          text: "Offen",
          notification: TicketState.ownersTicketsByStatus?.open || "0",
          path: "/app/tickets/my?status=open",
          // indicator: 10,
          indicatorColor: themeColors?.colorD91A32,
          onClick: () => {
            router.push({
              pathname: "/app/tickets/my",
              query: { status: "open" },
            });
          },
        },
        {
          text: "In Bearbeitung",
          notification: TicketState.ownersTicketsByStatus?.inProgress || "0",
          path: "/app/tickets/my?status=in_progress",
          // indicator: 10,
          indicatorColor: themeColors?.colorD91A32,
          onClick: () => {
            router.push({
              pathname: "/app/tickets/my",
              query: { status: "in_progress" },
            });
          },
        },
        {
          text: "Follow-up",
          notification: TicketState.ownersTicketsByStatus?.followUp || "0",
          path: "/app/tickets/my?status=follow_up",
          // indicator: 10,
          indicatorColor: themeColors?.colorD91A32,
          onClick: () => {
            router.push({
              pathname: "/app/tickets/my",
              query: { status: "follow_up" },
            });
          },
        },
        {
          text: "Geschlossen",
          notification: TicketState.ownersTicketsByStatus?.closed || "0",
          path: "/app/tickets/my?status=closed",
          // indicator: 10,
          indicatorColor: themeColors?.colorD91A32,
          onClick: () => {
            router.push({
              pathname: "/app/tickets/my",
              query: { status: "closed" },
            });
          },
        },
        {
          text: "Archiviert",
          notification: TicketState.ownersTicketsByStatus?.archived || "0",
          path: "/app/tickets/my?status=archived",
          // indicator: 10,
          indicatorColor: themeColors?.colorD91A32,
          onClick: () => {
            router.push({
              pathname: "/app/tickets/my",
              query: { status: "archived" },
            });
          },
        },
        {
          text: "Zur Besprechung",
          notification: TicketState.ownersTicketsByStatus?.discussion || "0",
          path: "/app/tickets/my?status=discussion",
          // indicator: 10,
          indicatorColor: themeColors?.colorD91A32,
          onClick: () => {
            router.push({
              pathname: "/app/tickets/my",
              query: { status: "discussion" },
            });
          },
        },
      ],
      plusIcon: true,
      onClick: (e: React.MouseEvent<HTMLElement>) => {
        const target = e.currentTarget as HTMLDivElement;
        const parent = target.parentElement as HTMLDivElement;
        const dropdown = parent.lastElementChild as HTMLUListElement;
        console.log(target.dataset.dropdown);
        router.push("/app/tickets/my");
      },
      iconRedirect: () => {
        return router.push("/app/tickets/create-ticket");
      },
      allowedRoles: [1, 2], // Super admin, Admin & User can access
      // separator: "Konto",
      path: [
        "/app/tickets/my",
        "/app/tickets/my?status=open",
        "/app/tickets/my?status=in_progress",
        "/app/tickets/my?status=follow_up",
        "/app/tickets/my?status=closed",
        "/app/tickets/my?status=archived",
        "/app/tickets/my?status=discussion",
      ],
    },
  ];

  //handle dropdown
  const handleDropDown = (path: string) => {
    // Toggle the dropdown state: If already open, close it; if closed, open it
    if (dropdown.includes(path)) {
      // If the path is already in the dropdown, remove it (close)
      setDropdown(dropdown.filter((e) => e !== path));
    } else {
      // If the path is not in the dropdown, add it (open)
      setDropdown([...dropdown, path]);
    }
  };

  return (
    <>
      <Grid className="m-1">
        <div className="flex justify-start items-start px-5 py-3">
          <Grid item xs={3.3}>
            <div className="flex justify-center items-center w-14 h-14 rounded-full bg-SecondaryHoverBtnColor">
              <span
                className={`text-colorD91A32 text-xl font-semibold interFonts`}
              >
                {getInitials()}
              </span>
            </div>
          </Grid>
          <Grid item xs={7.5} sx={{ pl: 1.5 }}>
            <p
              className={`ml-0.5 text-color0E0E0E interFonts font-semibold text-base`}
            >
              {vorname && nachname
                ? `${vorname} ${nachname}`
                : roleData?.roleName}
            </p>
            {userId && (
              <p
                className={`text-color707070 interFonts font-normal text-base`}
              >
                {userId}
              </p>
            )}
            <ButtonIcon className="pt-2" onClick={() => router.push("/logout")}>
              <LogoutIcon color={themeColors?.colorD91A32} className="mr-1" />
              <span
                className={`text-colorD91A32 interFonts text-base font-normal`}
              >
                Abmelden
              </span>
            </ButtonIcon>
          </Grid>
        </div>
      </Grid>
      {sidebarOptions &&
        sidebarOptions
          .filter(
            (item) =>
              roleData?.roleType &&
              item?.allowedRoles.includes(roleData?.roleType)
          )
          .map((item, i) => {
            return (
              <div key={i}>
                {item.separator && (
                  <div className="flex items-center pt-5 pb-2 pl-7">
                    <span
                      className={`text-color707070 interFonts text-sm font-normal leading-6 uppercase`}
                    >
                      {item.separator}
                    </span>
                  </div>
                )}
                <div
                  className={`sidebar-svg flex justify-between items-center pt-2.5 pb-2.5 pl-6 cursor-pointer ${
                    item.path?.some((path) => {
                      // Check if the path matches the current router path exactly
                      const isExactMatch = path === router.asPath;

                      // Check if the path includes "*" and matches any part of the current path
                      const isWildcardMatch =
                        path.includes("*") &&
                        router.asPath.startsWith(path.replace("*", ""));

                      return isExactMatch || isWildcardMatch;
                    })
                      ? "bg-activeMenuBg text-activeMenuTxt"
                      : "bg-activeMenuTxt hover:bg-activeMenuBg text-color0E0E0E hover:text-activeMenuTxt"
                  } ${i === 0 ? "mt-8" : ""} ${!item.separator && i > 0 ? "mt-1" : ""}`}
                  onClick={(e) => {
                    if (item.subOptions && item.subOptions.length > 0) {
                      // Ensure route change happens first
                      if (router.asPath !== item.path[0]) {
                        router.push(item.path[0]); // Navigate to the route
                      }
                      // Handle dropdown toggle separately, to avoid flickering
                      setTimeout(() => {
                        handleDropDown(item.path[0]); // Open/close dropdown
                      }, 0); // Delay to avoid flickering
                    } else {
                      // If no suboptions, just navigate to the route
                      if (router.asPath !== item.path[0]) {
                        item?.onClick && item?.onClick(e);
                      }
                    }
                  }}
                  onMouseEnter={() => setItemHover(item.text)}
                  onMouseLeave={() => setItemHover("")}
                >
                  <div className="flex items-center">
                    {item.icon}
                    <span
                      className={`interFonts text-base font-medium leading-4 pl-1.5 ${
                        item.path?.some((path) => path === router.asPath)
                          ? "text-activeMenuTxt"
                          : ""
                      }`}
                    >
                      {item.text}
                    </span>
                  </div>
                  {(item.plusIcon || item.dropDownIcon) && (
                    <div
                      className="px-6 group flex space-x-1 items-center cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation(); // Stop propagation to parent onClick
                        item.dropDownIcon && handleDropDown(item.path[0]);
                      }}
                    >
                      {item.dropDownIcon && (
                        <svg
                          className={` ${dropdown.some((e) => e === item.path[0]) ? "rotate-180" : ""} stroke-current 
                          ${item.path[0] === router.asPath ? "text-activeMenuTxt" : ""} 
                          ${
                            item.path?.some((path) => router.asPath === path) ||
                            itemHover === item.text
                              ? "text-activeMenuTxt"
                              : "text-color0E0E0E"
                          } group-hover:${
                            item.path?.some((path) => router.asPath === path) ||
                            itemHover === item.text
                              ? "text-activeMenuTxt"
                              : "text-colorD91A32"
                          }
                          `}
                          onClick={() => handleDropDown(item.path[0])}
                          width="15"
                          height="15"
                          viewBox="0 0 13 13"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M10.5625 4.875L6.5 8.9375L2.4375 4.875"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                      {item.plusIcon && (
                        <svg
                          onClick={() => {
                            CMSDispatch({
                              type: "REMOVE_PAGE_DATA",
                            });
                            CMSDispatch({
                              type: "IS_PAGE_SET_OR_KIT",
                              payload: { isPageSetOrKit: true },
                            });
                            item.iconRedirect();
                          }}
                          xmlns="http://www.w3.org/2000/svg"
                          width="13"
                          height="13"
                          viewBox="0 0 13 13"
                          fill="none"
                          className={`stroke-current ${
                            item.path?.some((path) => {
                              // Check if the path matches the current router path exactly
                              const isExactMatch = path === router.asPath;

                              // Check if the path includes "*" and matches any part of the current path
                              const isWildcardMatch =
                                path.includes("*") &&
                                router.asPath.startsWith(path.replace("*", ""));

                              return (
                                isExactMatch ||
                                isWildcardMatch ||
                                itemHover === item.text
                              );
                            })
                              ? "text-activeMenuTxt"
                              : "text-color0E0E0E"
                          } group-hover:${
                            item.path?.some((path) => {
                              // Check if the path matches the current router path exactly
                              const isExactMatch = path === router.asPath;

                              // Check if the path includes "*" and matches any part of the current path
                              const isWildcardMatch =
                                path.includes("*") &&
                                router.asPath.startsWith(path.replace("*", ""));

                              return (
                                isExactMatch ||
                                isWildcardMatch ||
                                itemHover === item.text
                              );
                            })
                              ? "text-activeMenuTxt"
                              : "text-colorD91A32"
                          }`}
                        >
                          <path
                            d="M2.03125 6.5H10.9688"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M6.5 2.03125V10.9688"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </div>
                  )}
                </div>
                {item?.subOptions &&
                  dropdown.some((e) => e === item.path[0]) && (
                    <ul
                      className="pl-14 transition-[height] overflow-hidden"
                      style={{
                        height: dropdown.some((e) => e === item.path[0])
                          ? "auto"
                          : "0px",
                      }}
                      data-dropdown={
                        dropdown.some((e) => e === item.path[0])
                          ? "active"
                          : "inactive"
                      }
                    >
                      {item?.subOptions?.map(
                        (subitem: { [key: string]: any }, j) => (
                          <li
                            key={j}
                            className={`${
                              router.asPath === subitem.path &&
                              "text-colorD91A32"
                            } my-4 font-medium cursor-pointer hover:text-activeMenuBg flex items-center justify-between pr-7`}
                            onClick={subitem.onClick}
                          >
                            {subitem.text}
                            {subitem?.indicator && (
                              <span className="bg-colorF3F3F3 text-sm text-colorD91A32 px-2">
                                {subitem?.indicator}
                              </span>
                            )}
                            {subitem?.notification && (
                              <div
                                className={` px-2 py-1 text-sm bg-colorF3F3F3 font-medium text-colorD91A32`}
                              >
                                {subitem?.notification}
                              </div>
                            )}
                          </li>
                        )
                      )}
                    </ul>
                  )}
              </div>
            );
          })}
    </>
  );
};

export default SidebarDrawer;
