import ButtonIcon from "@blueprint/frontend/components/button/buttonIcon";
import { Grid } from "@mui/material";
import { LogoutIcon, SettingsIcon } from "@blueprint/frontend/components/icons/icons";
import { themeColors } from "constants/colorCodes";
import { AuthContext } from "context/auth.context";
import { CMSContext } from "context/cms.context";
import { useRouter } from "next/router";
import { useContext, useState } from "react";
import { themeFontSizes } from "constants/fontSizes";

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
    dispatch: () => { },
  };
  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: null, roleData: null },
  };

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
      ? (vorname.charAt(0).toUpperCase() || "") + (nachname.charAt(0).toUpperCase() || "")
      : roleData?.roleName?.charAt(0)?.toUpperCase() || "";
  };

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
              router.asPath.startsWith("/app/dashboard") || itemHover === "Übersicht"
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
              router.asPath.startsWith("/app/dashboard") || itemHover === "Übersicht"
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
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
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
        router.push("/app/cms");
      },
      iconRedirect: () => {
        CMSDispatch({
          type: "REMOVE_PAGE_DATA",
        });
        router.push("/app/cms/kit");
      },
      allowedRoles: [1, 2], // Admin and Super Admin can access
      separator: "",
      path: ["/app/cms", "/app/cms/kit"],
    },
    {
      icon: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="user-settings"
        >
          <path
            d="M12 16.5C14.4853 16.5 16.5 14.4853 16.5 12C16.5 9.51472 14.4853 7.5 12 7.5C9.51472 7.5 7.5 9.51472 7.5 12C7.5 14.4853 9.51472 16.5 12 16.5Z"
            stroke={
              router.asPath.startsWith("/app/user-settings") || itemHover === "Kontoeinstellungen"
                ? themeColors?.activeMenuTxt
                : themeColors?.color0E0E0E
            }
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17.2181 6.10186C17.4583 6.31452 17.6854 6.54157 17.898 6.78175L20.4595 7.14752C20.8749 7.87084 21.1951 8.64476 21.4123 9.4501L19.8604 11.5193C19.8604 11.5193 19.8799 12.1605 19.8604 12.4807L21.413 14.5506C21.1953 15.3558 20.8745 16.1295 20.4586 16.8525L17.898 17.2183C17.898 17.2183 17.4584 17.6855 17.2183 17.8981L16.8525 20.4596C16.1292 20.875 15.3552 21.1952 14.5499 21.4124L12.4808 19.8605C12.1606 19.88 11.8395 19.88 11.5193 19.8605L9.44944 21.4131C8.64425 21.1954 7.87054 20.8746 7.1475 20.4587L6.7818 17.8982C6.54162 17.6856 6.31457 17.4585 6.10191 17.2184L3.54044 16.8526C3.12505 16.1293 2.80479 15.3553 2.58759 14.55L4.13957 12.4808C4.13957 12.4808 4.12005 11.8396 4.13951 11.5194L2.58691 9.44953C2.80466 8.64434 3.12545 7.87063 3.54132 7.14759L6.10177 6.78189C6.31443 6.54171 6.54148 6.31466 6.78166 6.102L7.14743 3.54053C7.87075 3.12514 8.64467 2.80488 9.45001 2.58768L11.5191 4.13961C11.8393 4.12014 12.1604 4.12014 12.4806 4.1396L14.5505 2.58701C15.3557 2.80475 16.1294 3.12554 16.8524 3.54141L17.2181 6.10186Z"
            stroke={
              router.asPath.startsWith("/app/user-settings") || itemHover === "Kontoeinstellungen"
                ? themeColors?.activeMenuTxt
                : themeColors?.color0E0E0E
            }
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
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
      path: ["/app/user-settings"],
    },

    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10.3628 12L3.23047 18.538" stroke={
            itemHover === "Tickets"
              ? themeColors?.activeMenuTxt
              : themeColors?.FilledInputBorderBottomColor
          } strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20.7692 18.5381L13.6367 12" stroke={
            itemHover === "Tickets"
              ? themeColors?.activeMenuTxt
              : themeColors?.FilledInputBorderBottomColor
          } strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21 5.25L12 13.5L3 5.25" stroke={
            itemHover === "Tickets"
              ? themeColors?.activeMenuTxt
              : themeColors?.FilledInputBorderBottomColor
          } strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3 5.25H21V18C21 18.1989 20.921 18.3897 20.7803 18.5303C20.6397 18.671 20.4489 18.75 20.25 18.75H3.75C3.55109 18.75 3.36032 18.671 3.21967 18.5303C3.07902 18.3897 3 18.1989 3 18V5.25Z" stroke={
            itemHover === "Tickets"
              ? themeColors?.activeMenuTxt
              : themeColors?.FilledInputBorderBottomColor
          } strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      text: "Tickets",
      subOptionOpen: router.asPath.startsWith("/app/s-tickets"),

      plusIcon: true,
      onClick: (e: React.MouseEvent<HTMLElement>) => {
        const target = e.currentTarget as HTMLDivElement;
        const parent = target.parentElement as HTMLDivElement;
        const dropdown = parent.lastElementChild as HTMLUListElement;
        console.log(target.dataset.dropdown);

        if (target.dataset.dropdown === "active") {
          dropdown.style.height = "0px";
          target.dataset.dropdown = "inactive";
          // arrow.style.transform = "rotate(-90deg)";
        } else {
          dropdown.style.height = dropdown.scrollHeight + "px";
          target.dataset.dropdown = "active";
          // arrow.style.transform = "rotate(0deg)";
        }
      },
      iconRedirect: () => {
        return false;
      },
      allowedRoles: [1, 2, 3], // Super admin, Admin & User can access
      // separator: "Konto",
      path: ["/app/s-tickets"], //need to change later this path
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M22 12H16L14 15H10L8 12H2"
            stroke={
              router.asPath.startsWith("/app/tickets") || itemHover === "Alle Tickets"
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
              router.asPath.startsWith("/app/tickets") || itemHover === "Alle Tickets"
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
      subOptionOpen: router.asPath.startsWith("/app/tickets"),
      subOptions: [
        {
          text: "Offen",
          path: "/app/tickets?status=open",
          notification: 10,
          // indicator: 10,
          indicatorColor: themeColors?.colorD91A32,
          onClick: () => {
            router.push({
              pathname: '/app/tickets',
              query: { status: "open" },
            });
          },
        },
        {
          text: "In Bearbeitung",
          notification: 1,
          path: "/app/tickets?status=inProgress",
          // indicator: 10,
          indicatorColor: themeColors?.colorD91A32,
          onClick: () => {
            router.push({
              pathname: '/app/tickets',
              query: { status: "inProgress" },
            });
          },
        },
        {
          text: "Follow-up",
          notification: 1,
          path: "/app/tickets?status=followUp",
          // indicator: 10,
          indicatorColor: themeColors?.colorD91A32,
          onClick: () => {
            router.push({
              pathname: '/app/tickets',
              query: { status: "followUp" },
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

        if (target.dataset.dropdown === "active") {
          dropdown.style.height = "0px";
          target.dataset.dropdown = "inactive";
          // arrow.style.transform = "rotate(-90deg)";
        } else {
          dropdown.style.height = dropdown.scrollHeight + "px";
          target.dataset.dropdown = "active";
          // arrow.style.transform = "rotate(0deg)";
        }
        router.push("/app/tickets");
      },
      iconRedirect: () => {
        router.push("/app/tickets/create-ticket");
      },
      allowedRoles: [1, 2, 3], // Super admin, Admin & User can access
      // separator: "Konto",
      path: ["/app/tickets"],
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M22 12H16L14 15H10L8 12H2"
            stroke={
              router.asPath.startsWith("/app/tickets/my") || itemHover === "Meine Tickets"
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
              router.asPath.startsWith("/app/tickets/my") || itemHover === "Meine Tickets"
                ? themeColors?.activeMenuTxt
                : themeColors?.color0E0E0E
            }
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      text: "Meine Tickets",
      subOptionOpen: router.asPath.startsWith("/app/tickets/my"),
      subOptions: [
        {
          text: "Offen",
          notification: 10,
          path: "/app/tickets/my?status=open",
          // indicator: 10,
          indicatorColor: themeColors?.colorD91A32,
          onClick: () => {
            router.push({
              pathname: '/app/tickets/my',
              query: { status: "open" },
            });
          },
        },
        {
          text: "In Bearbeitung",
          notification: 1,
          path: "/app/tickets/my?status=inProgress",
          // indicator: 10,
          indicatorColor: themeColors?.colorD91A32,
          onClick: () => {
            router.push({
              pathname: '/app/tickets/my',
              query: { status: "inProgress" },
            });
          },
        },
        {
          text: "Follow-up",
          notification: 1,
          path: "/app/tickets/my?status=followUp",
          // indicator: 10,
          indicatorColor: themeColors?.colorD91A32,
          onClick: () => {
            router.push({
              pathname: '/app/tickets/my',
              query: { status: "followUp" },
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

        if (target.dataset.dropdown === "active") {
          dropdown.style.height = "0px";
          target.dataset.dropdown = "inactive";
          // arrow.style.transform = "rotate(-90deg)";
        } else {
          dropdown.style.height = dropdown.scrollHeight + "px";
          target.dataset.dropdown = "active";
          // arrow.style.transform = "rotate(0deg)";
        }
        router.push("/app/tickets/my");
      },
      iconRedirect: () => {
        return false;
      },
      allowedRoles: [1, 2], // Super admin, Admin & User can access
      // separator: "Konto",
      path: ["/app/tickets/my"],
    },
  ];

  return (
    <>
      <Grid className="overflow-hidden m-1">
        <div className="flex justify-start items-start px-5 py-3">
          <Grid item xs={3.3}>
            <div className="flex justify-center items-center w-14 h-14 rounded-full bg-SecondaryHoverBtnColor">
              <span className={`text-colorD91A32 text-xl font-semibold interFonts`}>{getInitials()}</span>
            </div>
          </Grid>
          <Grid item xs={7.5} sx={{ pl: 1.5 }}>
            <p className={`ml-0.5 text-color0E0E0E interFonts font-semibold text-base`}>
              {vorname && nachname ? `${vorname} ${nachname}` : roleData?.roleName}
            </p>
            {userId && <p className={`text-color707070 interFonts font-normal text-base`}>{userId}</p>}
            <ButtonIcon className="pt-2" onClick={() => router.push("/app/logout")}>
              <LogoutIcon color={themeColors?.colorD91A32} className="mr-1" />
              <span className={`text-colorD91A32 interFonts text-base font-normal`}>Abmelden</span>
            </ButtonIcon>
          </Grid>
        </div>
      </Grid>
      {sidebarOptions &&
        sidebarOptions
          .filter((item) => roleData?.roleType && item?.allowedRoles.includes(roleData?.roleType))
          .map((item, i) => {
            return (
              <div key={i}>
                {item.separator && (
                  <div className="flex items-center pt-5 pb-2 pl-7">
                    <span className={`text-color707070 interFonts text-sm font-normal leading-6 uppercase`}>
                      {item.separator}
                    </span>
                  </div>
                )}
                <div
                  className={`sidebar-svg flex justify-between items-center pt-2.5 pb-2.5 pl-6 cursor-pointer ${item.path?.some((path) => router.asPath.startsWith(path))
                    ? "bg-activeMenuBg"
                    : "bg-colorF3F3F3 hover:bg-activeMenuBg"
                    }  text-color0E0E0E hover:text-activeMenuTxt ${i === 0 ? "mt-8" : ""} ${!item.separator && i > 0 ? "mt-1" : ""
                    }`}
                  onClick={item.onClick}
                  onMouseEnter={() => setItemHover(item.text)}
                  onMouseLeave={() => setItemHover("")}
                >
                  <div className="flex items-center">
                    {item.icon}
                    <span
                      className={`interFonts text-base font-medium leading-4 pl-1.5 ${item.path?.some((path) => router.asPath.startsWith(path)) ? "text-activeMenuTxt" : ""
                        }`}
                    >
                      {item.text}
                    </span>
                  </div>
                  {item.plusIcon && (
                    <div
                      className="px-7 cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation(); // Stop propagation to parent onClick
                        item.iconRedirect(); // Call the iconRedirect function
                      }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="13"
                        height="13"
                        viewBox="0 0 13 13"
                        fill="none"
                        className={`stroke-current ${item.path?.some((path) => router.asPath.startsWith(path)) || itemHover === item.text
                          ? "text-activeMenuTxt"
                          : "text-color0E0E0E"
                          } group-hover:${item.path?.some((path) => router.asPath.startsWith(path)) || itemHover === item.text
                            ? "text-activeMenuTxt"
                            : "text-colorD91A32"
                          }`}
                      >
                        <path d="M2.03125 6.5H10.9688" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M6.5 2.03125V10.9688" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  )}
                </div>
                {item?.subOptions && (
                  <ul
                    className="pl-14 transition-[height] overflow-hidden"
                    style={{ height: item?.subOptionOpen ? "auto" : "0px" }}
                    data-dropdown={item?.subOptionOpen ? "active" : "inactive"}
                  >
                    {item?.subOptions?.map((subitem: { [key: string]: any }, j) => (
                      <li
                        key={j}
                        className={`${router.asPath === subitem.path && "text-colorD91A32"} my-4 font-medium cursor-pointer hover:text-activeMenuBg flex items-center justify-between pr-7`}
                        onClick={subitem.onClick}
                      >
                        {subitem.text}
                        {subitem?.indicator && (
                          <span className="bg-colorF3F3F3 text-sm text-colorD91A32 px-2">{subitem?.indicator}</span>
                        )}
                        {subitem?.notification && (
                          <div className={` px-2 py-1 text-sm bg-colorF3F3F3 font-medium text-colorD91A32`}>
                            {subitem?.notification}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
    </>
  );
};

export default SidebarDrawer;
