import Link from "next/link";
import { useContext, useState } from "react";
import Image from "next/image";
import { HeaderContext } from "context/header.context";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import IconButton from "@blueprint/frontend/components/iconButton/iconButton";
import FlyoutMenus from "components/flyoutMenus/flyoutMenus";

/**
 * Header component renders the site's header, including navigation links and action buttons.
 *
 * @returns {JSX.Element} The rendered header component.
 */
const Header: React.FC = () => {
  // Fetch help flag from environment variables
  const help = parseInt(process.env.NEXT_PUBLIC_HELP || "0", 10);

  // State to track which button is hovered
  const [hoveredBtn, setHoveredBtn] = useState({
    hilfe: false,
    login: false,
  });

  // Context for managing header state and dispatching actions
  const { state: HeaderState, dispatch: HeaderDispatch } = useContext(HeaderContext) || {
    state: {},
    dispatch: () => {},
  };

  // Array for page links; can be dynamically populated
  const pageLinks: { text: string; href: string }[] = [];

  return (
    <>
      <div className="d-header-wrap">
        <header
          className="d-header-landing clearfix"
          style={{
            // Apply bottom border conditionally
            borderBottom: HeaderState?.selectedMenu === 0 ? `1px solid ${themeColors.colorD6D8DC}` : "unset",
          }}
        >
          <div className="wrap flex justify-between h-52 items-center">
            <div className="title flex">
              <IconButton
                aria-label="menu"
                className="p-0 mr-3 block lg:hidden"
                onClick={() => {
                  // Dispatch action to open mobile menu
                  HeaderDispatch({
                    type: "HEADER",
                    payload: { mobileMenu: true, isMobile: true, selectedMenu: 0 },
                  });
                }}
              >
                <svg width="18" height="15" viewBox="0 0 18 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="18" height="3" fill={themeColors.color3C3C3C} />
                  <rect y="6" width="18" height="3" fill={themeColors.color3C3C3C} />
                  <rect y="12" width="18" height="3" fill={themeColors.color3C3C3C} />
                </svg>
              </IconButton>

              <Link href={"/"}>
                <Image src={"/logo.svg"} width={67} height={20} alt="logo" />
              </Link>
            </div>
            {/* Desktop page links */}
            <div className="xs:hidden lg:block">
              <ul className="flex cursor-pointer">
                {/* Iterate over pageLinks to create navigation items */}
                {pageLinks.map((item) => (
                  <li
                    key={item.href} // Key prop for list items
                    className={`flex justify-center items-center mr-8 font-medium text-lg leading-[22px] h-[52px] hover:text-colorD91A32 text-color3C3C3C`}
                  >
                    <Link className="flex justify-center items-center h-[52px]" href={item.href}>
                      {item.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="text-right">
              {/* Desktop options */}
              <div className="flex xs:hidden sm:block">
                <div className="flex flex-row justify-between">
                  {help === 1 && (
                    <IconButton
                      aria-label="Help"
                      className="p-0 mr-4 flex"
                      onClick={() => {
                        // Dispatch action to open help menu
                        HeaderDispatch({
                          type: "HEADER",
                          payload: { isMobile: false, selectedMenu: 1 },
                        });
                      }}
                      onMouseEnter={() => setHoveredBtn({ hilfe: true, login: false })}
                      onMouseLeave={() => setHoveredBtn({ hilfe: false, login: false })}
                    >
                      <svg className="mr-1" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M7.25 12.5C10.1495 12.5 12.5 10.1495 12.5 7.25C12.5 4.35051 10.1495 2 7.25 2C4.35051 2 2 4.35051 2 7.25C2 10.1495 4.35051 12.5 7.25 12.5Z"
                          stroke={hoveredBtn.hilfe ? themeColors.colorD91A32 : themeColors.color707070}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M10.9622 10.9624L13.9997 13.9999"
                          stroke={hoveredBtn.hilfe ? themeColors.colorD91A32 : themeColors.color707070}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <p className={`text-lg ${hoveredBtn.hilfe ? "text-colorD91A32" : "text-color707070 hover:text-colorD91A32"} font-medium`}>Hilfe</p>
                    </IconButton>
                  )}
                  <IconButton
                    aria-label="Login"
                    className="p-0 flex"
                    onClick={() => {
                      // Dispatch action to open login menu
                      HeaderDispatch({
                        type: "HEADER",
                        payload: { isMobile: false, selectedMenu: 2 },
                      });
                    }}
                    onMouseEnter={() => setHoveredBtn({ hilfe: false, login: true })}
                    onMouseLeave={() => setHoveredBtn({ hilfe: false, login: false })}
                  >
                    <svg className="mr-1" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M9 17C13.4183 17 17 13.4183 17 9C17 4.58172 13.4183 1 9 1C4.58172 1 1 4.58172 1 9C1 13.4183 4.58172 17 9 17Z"
                        stroke={hoveredBtn.login ? themeColors.colorD91A32 : themeColors.color707070}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M9.00033 11.6667C10.8413 11.6667 12.3337 10.1743 12.3337 8.33333C12.3337 6.49238 10.8413 5 9.00033 5C7.15938 5 5.66699 6.49238 5.66699 8.33333C5.66699 10.1743 7.15938 11.6667 9.00033 11.6667Z"
                        stroke={hoveredBtn.login ? themeColors.colorD91A32 : themeColors.color707070}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M3.64941 14.9477C4.15159 13.9604 4.91718 13.1312 5.86144 12.5521C6.8057 11.973 7.89179 11.6665 8.99948 11.6665C10.1072 11.6665 11.1933 11.973 12.1375 12.5521C13.0818 13.1312 13.8474 13.9603 14.3496 14.9477"
                        stroke={hoveredBtn.login ? themeColors.colorD91A32 : themeColors.color707070}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <p className={`text-lg ${hoveredBtn.login ? "text-colorD91A32" : "text-color707070 hover:text-colorD91A32"} font-medium`}>Anmelden</p>
                  </IconButton>
                </div>
              </div>

              {/* Mobile options */}
              <div className="flex xs:flex-wrap sm:hidden">
                {help === 1 && (
                  <IconButton
                    aria-label="Search"
                    className="pr-7 flex"
                    onClick={() => {
                      // Dispatch action to open search menu
                      HeaderDispatch({
                        type: "HEADER",
                        payload: { mobileMenu: false, isMobile: true, selectedMenu: 1 },
                      });
                    }}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M23.6672 21.6284L18.2225 16.1836C19.5341 14.4363 20.2416 12.3097 20.2382 10.1249C20.2382 4.54115 15.6971 0 10.1249 0C4.55273 0 0 4.54115 0 10.1249C0 15.7087 4.54115 20.2498 10.1249 20.2382C12.3097 20.2416 14.4363 19.5341 16.1836 18.2225L21.6284 23.6672C22.2039 24.1438 23.0475 24.1042 23.5759 23.5759C24.1042 23.0475 24.1438 22.2039 23.6672 21.6284ZM2.89614 10.1249C2.89614 6.13257 6.13257 2.89614 10.1249 2.89614C14.1172 2.89614 17.3537 6.13257 17.3537 10.1249C17.3537 14.1172 14.1172 17.3537 10.1249 17.3537C6.13521 17.3473 2.90252 14.1146 2.89614 10.1249Z"
                        fill={themeColors.color3C3C3C}
                      />
                    </svg>
                  </IconButton>
                )}
                <IconButton
                  aria-label="Login"
                  className="flex"
                  onClick={() => {
                    // Dispatch action to open login menu on mobile
                    HeaderDispatch({
                      type: "HEADER",
                      payload: { mobileMenu: false, isMobile: true, selectedMenu: 2 },
                    });
                  }}
                >
                  <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M13 25C19.6274 25 25 19.6274 25 13C25 6.37258 19.6274 1 13 1C6.37258 1 1 6.37258 1 13C1 19.6274 6.37258 25 13 25Z"
                      stroke={themeColors.color3C3C3C}
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M13 17C15.7614 17 18 14.7614 18 12C18 9.23858 15.7614 7 13 7C10.2386 7 8 9.23858 8 12C8 14.7614 10.2386 17 13 17Z"
                      stroke={themeColors.color3C3C3C}
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M4.97461 21.9218C5.72787 20.4408 6.87626 19.1971 8.29265 18.3284C9.70903 17.4598 11.3382 17 12.9997 17C14.6613 17 16.2904 17.4598 17.7068 18.3284C19.1232 19.1971 20.2716 20.4407 21.0248 21.9217"
                      stroke={themeColors.color3C3C3C}
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </IconButton>
              </div>
            </div>
          </div>
        </header>
      </div>
      {/* Render flyout menus with page links */}
      <FlyoutMenus pageLinks={pageLinks} />
    </>
  );
};

export default Header;
