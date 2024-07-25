import IconButton from "@blueprint/frontend/components/iconButton/iconButton";
import { Grid } from "@mui/material";
import { themeColors } from "constants/colorCodes";
import { AuthContext } from "context/auth.context";
import { CMSContext } from "context/cms.context";
import { useRouter } from "next/router";
import { useContext, useState } from "react";

const SidebarDrawer = () => {
  const router = useRouter();
  const [itemHover, setItemHover] = useState("");
  const { dispatch: CMSDispatch } = useContext(CMSContext) || { dispatch: () => {} };
  const { state: AuthState } = useContext(AuthContext) || { state: { userData: null, roleData: null } };

  const { vorname, nachname } = AuthState?.userData as { vorname: string; nachname: string };
  const roleData = AuthState?.roleData;
  const userId = "";

  const getInitials = () => {
    return vorname && nachname
      ? (vorname.charAt(0).toUpperCase() || "") + (nachname.charAt(0).toUpperCase() || "")
      : roleData?.roleName?.charAt(0)?.toUpperCase() || "";
  };

  const sidebarOptions = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="webadmin">
          <path
            d="M22 12H16L14 15H10L8 12H2"
            stroke={router.pathname.startsWith("/app/cms") || itemHover === "Webadmin" ? themeColors?.activeMenuTxt : themeColors?.colorD91A32}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5.45 5.11L2 12V18C2 18.5304 2.21071 19.0391 2.58579 19.4142C2.96086 19.7893 3.46957 20 4 20H20C20.5304 20 21.0391 19.7893 21.4142 19.4142C21.7893 19.0391 22 18.5304 22 18V12L18.55 5.11C18.3844 4.77679 18.1292 4.49637 17.813 4.30028C17.4967 4.10419 17.1321 4.0002 16.76 4H7.24C6.86792 4.0002 6.50326 4.10419 6.18704 4.30028C5.87083 4.49637 5.61558 4.77679 5.45 5.11V5.11Z"
            stroke={router.pathname.startsWith("/app/cms") || itemHover === "Webadmin" ? themeColors?.activeMenuTxt : themeColors?.color0E0E0E}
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
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="dashboard">
          <path
            d="M20.25 20.2501V10.8319C20.25 10.7274 20.2282 10.624 20.1859 10.5284C20.1436 10.4329 20.0818 10.3472 20.0045 10.2769L12.504 3.45799C12.3659 3.33248 12.186 3.26293 11.9995 3.26294C11.8129 3.26295 11.633 3.3325 11.4949 3.45803L3.99545 10.2769C3.91814 10.3472 3.85637 10.4329 3.8141 10.5284C3.77183 10.624 3.75 10.7273 3.75 10.8318V20.2501"
            stroke={router.pathname.startsWith("/app/dashboard") || itemHover === "Übersicht" ? themeColors?.activeMenuTxt : themeColors?.color0E0E0E}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.249 20.2493V14.9993C14.249 14.8004 14.17 14.6096 14.0294 14.4689C13.8887 14.3283 13.6979 14.2493 13.499 14.2493H10.499C10.3001 14.2493 10.1093 14.3283 9.96869 14.4689C9.82804 14.6096 9.74902 14.8004 9.74902 14.9993V20.2493"
            stroke={router.pathname.startsWith("/app/dashboard") || itemHover === "Übersicht" ? themeColors?.activeMenuTxt : themeColors?.colorD91A32}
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
      allowedRoles: [3], // user can access
      separator: "",
      path: ["/app/dashboard"],
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="user-settings">
          <path
            d="M12 16.5C14.4853 16.5 16.5 14.4853 16.5 12C16.5 9.51472 14.4853 7.5 12 7.5C9.51472 7.5 7.5 9.51472 7.5 12C7.5 14.4853 9.51472 16.5 12 16.5Z"
            stroke={
              router.pathname.startsWith("/app/user-settings") || itemHover === "Kontoeinstellungen" ? themeColors?.activeMenuTxt : themeColors?.color0E0E0E
            }
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17.2181 6.10186C17.4583 6.31452 17.6854 6.54157 17.898 6.78175L20.4595 7.14752C20.8749 7.87084 21.1951 8.64476 21.4123 9.4501L19.8604 11.5193C19.8604 11.5193 19.8799 12.1605 19.8604 12.4807L21.413 14.5506C21.1953 15.3558 20.8745 16.1295 20.4586 16.8525L17.898 17.2183C17.898 17.2183 17.4584 17.6855 17.2183 17.8981L16.8525 20.4596C16.1292 20.875 15.3552 21.1952 14.5499 21.4124L12.4808 19.8605C12.1606 19.88 11.8395 19.88 11.5193 19.8605L9.44944 21.4131C8.64425 21.1954 7.87054 20.8746 7.1475 20.4587L6.7818 17.8982C6.54162 17.6856 6.31457 17.4585 6.10191 17.2184L3.54044 16.8526C3.12505 16.1293 2.80479 15.3553 2.58759 14.55L4.13957 12.4808C4.13957 12.4808 4.12005 11.8396 4.13951 11.5194L2.58691 9.44953C2.80466 8.64434 3.12545 7.87063 3.54132 7.14759L6.10177 6.78189C6.31443 6.54171 6.54148 6.31466 6.78166 6.102L7.14743 3.54053C7.87075 3.12514 8.64467 2.80488 9.45001 2.58768L11.5191 4.13961C11.8393 4.12014 12.1604 4.12014 12.4806 4.1396L14.5505 2.58701C15.3557 2.80475 16.1294 3.12554 16.8524 3.54141L17.2181 6.10186Z"
            stroke={
              router.pathname.startsWith("/app/user-settings") || itemHover === "Kontoeinstellungen" ? themeColors?.activeMenuTxt : themeColors?.color0E0E0E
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
            <IconButton className="pt-1" onClick={() => router.push("/app/user-settings")}>
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-1">
                <path
                  d="M8 11C9.65685 11 11 9.65685 11 8C11 6.34315 9.65685 5 8 5C6.34315 5 5 6.34315 5 8C5 9.65685 6.34315 11 8 11Z"
                  stroke={themeColors?.colorD91A32}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M11.4787 4.06785C11.6389 4.20962 11.7902 4.36098 11.932 4.5211L13.6397 4.76495C13.9166 5.24717 14.1301 5.76311 14.2749 6.3L13.2402 7.67949C13.2402 7.67949 13.2532 8.10696 13.2403 8.32041L14.2753 9.70032C14.1302 10.2371 13.9163 10.7529 13.6391 11.2349L11.932 11.4788C11.932 11.4788 11.6389 11.7902 11.4788 11.932L11.235 13.6397C10.7528 13.9166 10.2368 14.1301 9.69994 14.2749L8.32054 13.2403C8.10707 13.2532 7.89301 13.2532 7.67954 13.2403L6.29962 14.2753C5.76283 14.1302 5.24703 13.9163 4.765 13.6391L4.5212 11.9321C4.36108 11.7903 4.20971 11.639 4.06794 11.4788L2.36029 11.235C2.08337 10.7528 1.86986 10.2368 1.72506 9.69994L2.75971 8.32046C2.75971 8.32046 2.7467 7.89299 2.75967 7.67954L1.72461 6.29962C1.86977 5.76283 2.08363 5.24702 2.36088 4.765L4.06785 4.5212C4.20962 4.36108 4.36098 4.20971 4.5211 4.06794L4.76495 2.36029C5.24717 2.08337 5.76311 1.86986 6.3 1.72506L7.6794 2.75968C7.89288 2.7467 8.10694 2.7467 8.32041 2.75967L9.70032 1.72461C10.2371 1.86977 10.7529 2.08363 11.2349 2.36088L11.4787 4.06785Z"
                  stroke={themeColors?.colorD91A32}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className={`text-colorD91A32 interFonts text-base font-normal`}>Profil</span>
            </IconButton>
            <IconButton className="pt-1" onClick={() => router.push("/app/logout")}>
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-1">
                <path d="M5.12402 5.375L2.49971 8L5.12402 10.625" stroke={themeColors?.colorD91A32} strokeLinecap="round" strokeLinejoin="round" />
                <path d="M9.5 8H2.50184" stroke={themeColors?.colorD91A32} strokeLinecap="round" strokeLinejoin="round" />
                <path
                  d="M9.5 13.5H13C13.1326 13.5 13.2598 13.4473 13.3536 13.3536C13.4473 13.2598 13.5 13.1326 13.5 13V3C13.5 2.86739 13.4473 2.74021 13.3536 2.64645C13.2598 2.55268 13.1326 2.5 13 2.5H9.5"
                  stroke={themeColors?.colorD91A32}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className={`text-colorD91A32 interFonts text-base font-normal`}>Abmelden</span>
            </IconButton>
          </Grid>
        </div>
      </Grid>
      {sidebarOptions &&
        sidebarOptions
          .filter((item) => roleData?.roleType && item?.allowedRoles.includes(roleData?.roleType))
          .map((item, i) => (
            <div key={i}>
              {item.separator && (
                <div className="flex items-center pt-5 pb-2 pl-7">
                  <span className={`text-color707070 interFonts text-sm font-normal leading-6 uppercase`}>{item.separator}</span>
                </div>
              )}
              <div
                className={`sidebar-svg flex justify-between items-center pt-2.5 pb-2.5 pl-6 cursor-pointer ${
                  item.path?.some((path) => router.pathname.startsWith(path)) ? "bg-activeMenuBg" : "bg-activeMenuTxt hover:bg-activeMenuBg"
                }  text-color0E0E0E hover:text-activeMenuTxt ${i === 0 ? "mt-8" : ""} ${!item.separator && i > 0 ? "mt-1" : ""}`}
                onClick={item.onClick}
                onMouseEnter={() => setItemHover(item.text)}
                onMouseLeave={() => setItemHover("")}
              >
                <div className="flex items-center">
                  {item.icon}
                  <span
                    className={`interFonts text-base font-medium leading-4 pl-1.5 ${
                      item.path?.some((path) => router.pathname.startsWith(path)) ? "text-activeMenuTxt" : ""
                    }`}
                  >
                    {item.text}
                  </span>
                </div>
                {item.plusIcon && (
                  <div
                    className="px-7 group cursor-pointer"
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
                      className={`stroke-current ${
                        router.pathname.startsWith("/app/cms") || itemHover === "Webadmin" ? "text-activeMenuTxt" : "text-color0E0E0E"
                      } group-hover:${router.pathname.startsWith("/app/cms") || itemHover === "Webadmin" ? "text-activeMenuTxt" : "text-colorD91A32"}`}
                    >
                      <path d="M2.03125 6.5H10.9688" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M6.5 2.03125V10.9688" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                )}
              </div>
            </div>
          ))}
    </>
  );
};

export default SidebarDrawer;
