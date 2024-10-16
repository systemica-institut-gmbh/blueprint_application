import { useContext, useEffect, useState } from "react";
import Link from "next/link";
import jwt from "jsonwebtoken";
import { useRouter } from "next/router";
import Image from "next/image";
import { HeaderContext } from "context/header.context";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import ButtonIcon from "@blueprint/frontend/components/button/buttonIcon";
import { LoginIcon, SearchIcon, SettingsIcon } from "@blueprint/frontend/components/icons/icons";
import FlyoutMenus from "components/flyoutMenus/flyoutMenus";

import { TokenPayload } from "@shared/interfaces/contextInterface";

/**
 * Header component renders the site's header, including navigation links and action buttons.
 *
 * @returns {JSX.Element} The rendered header component.
 */
const Header: React.FC = () => {
  // Router instance for navigation
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(true);
  let lastScrollY = 0; // Variable to store the last scroll position

  const handleScroll = () => {
    const currentScrollY = window.scrollY; // Get the current vertical scroll position

    // Threshold for detecting scroll up/down
    const threshold = 2; // Adjust this value to change sensitivity
    const headerHeight = 90; // Height of the header in pixels

    // Only apply hide/show logic if scrolled down more than the header height
    if (currentScrollY > headerHeight) {
      // Check if the user is scrolling down
      if (currentScrollY - lastScrollY > threshold) {
        setIsVisible(false); // Hide the header
      }
      // Check if the user is scrolling up
      else if (lastScrollY - currentScrollY > threshold) {
        setIsVisible(true); // Show the header
      }
    }

    lastScrollY = currentScrollY; // Update the last scroll position for the next scroll event
  };

  useEffect(() => {
    // Add the scroll event listener when the component mounts
    window.addEventListener("scroll", handleScroll);
    // Cleanup function to remove the event listener when the component unmounts
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []); // Empty array so it only runs on mount

  // Fetch help flag from environment variables
  const help = parseInt(process.env.NEXT_PUBLIC_HELP || "0", 10);

  const [isLoggedin, setIsLoggedin] = useState(false);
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

  useEffect(() => {
    const token = localStorage.getItem(`${process.env.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-token`);

    // If no token, redirect to logout
    if (!token) {
      setIsLoggedin(false);
      return;
    }

    try {
      // Decode and verify token
      const decodedToken = jwt.decode(token) as TokenPayload;
      const expirationTime = decodedToken.exp * 1000; // Convert expiration time to milliseconds
      const currentTime = Date.now();

      if (currentTime > expirationTime) {
        // Token is expired, redirect to logout
        setIsLoggedin(false);
      } else {
        setIsLoggedin(true);
      }
    } catch (error) {
      // Token is invalid, redirect to logout
      setIsLoggedin(false);
    }
  }, [router]);

  // Array for page links; can be dynamically populated
  const pageLinks: { text: string; href: string; subMenuContent?: React.ReactNode | null }[] = [];

  return (
    <>
      <div className="d-header-wrap">
        <header
          className={`d-header-landing clearfix ${
            HeaderState?.selectedMenu === 0 || HeaderState?.selectedMenu === 6 ? (isVisible ? "fade-in" : "fade-out") : ""
          }`}
          style={{
            // Apply bottom border conditionally
            borderBottom: HeaderState?.selectedMenu === 0 || HeaderState?.selectedMenu === 6 ? `1px solid ${themeColors.colorD6D8DC}` : "unset",
          }}>
          <div className="wrap flex justify-between h-52 items-center">
            <div className="title flex">
              <ButtonIcon
                aria-label="menu"
                className="p-0 mr-3 block lg:hidden"
                onClick={() => {
                  // Dispatch action to open mobile menu
                  HeaderDispatch({
                    type: "HEADER",
                    payload: { mobileMenu: true, isMobile: true, selectedMenu: 0 },
                  });
                }}>
                <svg width="18" height="15" viewBox="0 0 18 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="18" height="3" fill={themeColors.color3C3C3C} />
                  <rect y="6" width="18" height="3" fill={themeColors.color3C3C3C} />
                  <rect y="12" width="18" height="3" fill={themeColors.color3C3C3C} />
                </svg>
              </ButtonIcon>

              <Link href={"/"}>
                <Image src={"/logo.png"} width={67} height={20} alt="logo" />
              </Link>
            </div>
            {/* Desktop page links */}

            <div className="xs:hidden lg:block">
              <ul className="flex cursor-pointer">
                {pageLinks.map((item) => (
                  <li
                    key={item.href}
                    className={`flex justify-center items-center mr-8 font-medium text-base leading-[22px] h-[52px] text-color3C3C3C ${
                      router.asPath === item.href && (HeaderState?.selectedMenu === 0 || HeaderState?.selectedMenu === 6)
                        ? "!text-colorD91A32"
                        : "hover:!text-colorD91A32"
                    }`}
                    onClick={() => {
                      HeaderDispatch({
                        type: "HEADER",
                        payload: { mobileMenu: false, isMobile: false, selectedMenu: 0 },
                      });
                    }}
                    onMouseEnter={() => {
                      HeaderDispatch({
                        type: "HEADER",
                        payload: { mobileMenu: false, isMobile: false, selectedMenu: 6, subMenuContent: item?.subMenuContent || null },
                      });
                    }}>
                    <Link
                      href={router.asPath !== item.href ? item.href : "#"}
                      className={`flex justify-center items-center h-[52px] border-b-2 border-transparent ${
                        router.asPath === item.href && (HeaderState?.selectedMenu === 0 || HeaderState?.selectedMenu === 6)
                          ? "!border-colorD91A32"
                          : HeaderState?.selectedMenu === 0 || HeaderState?.selectedMenu === 6
                          ? "hover:!border-colorD91A32"
                          : ""
                      }`}>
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
                    <ButtonIcon
                      aria-label="Help"
                      className={`p-0 mr-4 flex h-[52px] border-b-2 border-transparent ${
                        HeaderState?.selectedMenu ? "hover:border-transparent" : "hover:border-colorD91A32"
                      } `}
                      onClick={() => {
                        // Dispatch action to open help menu
                        HeaderDispatch({
                          type: "HEADER",
                          payload: { isMobile: false, selectedMenu: 1 },
                        });
                      }}
                      onMouseEnter={() => {
                        if (HeaderState?.selectedMenu !== 1) {
                          HeaderDispatch({
                            type: "HEADER",
                            payload: { isMobile: false, selectedMenu: 0 },
                          });
                        }
                        setHoveredBtn({ hilfe: true, login: false });
                      }}
                      onMouseLeave={() => setHoveredBtn({ hilfe: false, login: false })}>
                      <SearchIcon
                        color={hoveredBtn.hilfe || HeaderState?.selectedMenu === 1 ? themeColors.colorD91A32 : themeColors.color707070}
                        className="mr-1"
                      />
                      <p
                        className={`text-base ${
                          hoveredBtn.hilfe || HeaderState?.selectedMenu === 1 ? "text-colorD91A32" : "text-color707070 hover:text-colorD91A32"
                        } font-medium`}>
                        Hilfe
                      </p>
                    </ButtonIcon>
                  )}

                  {!isLoggedin && (
                    <ButtonIcon
                      aria-label="Login"
                      className={`p-0 flex h-[52px] border-b-2 border-transparent ${
                        HeaderState?.selectedMenu ? "hover:border-transparent" : "hover:border-colorD91A32"
                      } `}
                      onClick={() => {
                        // Dispatch action to open login menu
                        HeaderDispatch({
                          type: "HEADER",
                          payload: { isMobile: false, selectedMenu: 2 },
                        });
                      }}
                      onMouseEnter={() => {
                        if (HeaderState?.selectedMenu !== 2) {
                          HeaderDispatch({
                            type: "HEADER",
                            payload: { isMobile: false, selectedMenu: 0 },
                          });
                        }
                        setHoveredBtn({ hilfe: false, login: true });
                      }}
                      onMouseLeave={() => setHoveredBtn({ hilfe: false, login: false })}>
                      <LoginIcon
                        color={hoveredBtn.login || HeaderState?.selectedMenu === 2 ? themeColors.colorD91A32 : themeColors.color707070}
                        className="mr-1"
                        width="16"
                        height="16"
                      />
                      <p
                        className={`text-base ${
                          hoveredBtn.login || HeaderState?.selectedMenu === 2 ? "text-colorD91A32" : "text-color707070 hover:text-colorD91A32"
                        } font-medium`}>
                        Anmelden
                      </p>
                    </ButtonIcon>
                  )}

                  {isLoggedin && (
                    <ButtonIcon
                      aria-label="Profil On header"
                      className="p-0 flex"
                      onMouseEnter={() => setHoveredBtn({ hilfe: false, login: true })}
                      onMouseLeave={() => setHoveredBtn({ hilfe: false, login: false })}
                      onClick={() => {
                        router.push("/app/dashboard");
                      }}>
                      <LoginIcon color={hoveredBtn.login ? themeColors.colorD91A32 : themeColors.color707070} className="mr-1" width="16" height="16" />
                      <span className={`text-base ${hoveredBtn.login ? "text-colorD91A32" : "text-color707070 hover:text-colorD91A32"} font-medium`}>
                        Ihr Konto
                      </span>
                    </ButtonIcon>
                  )}
                </div>
              </div>

              {/* Mobile options */}
              <div className="flex xs:flex-wrap sm:hidden">
                {help === 1 && (
                  <ButtonIcon
                    aria-label="Search"
                    className="pr-7 flex"
                    onClick={() => {
                      // Dispatch action to open search menu
                      HeaderDispatch({
                        type: "HEADER",
                        payload: { mobileMenu: false, isMobile: true, selectedMenu: 1 },
                      });
                    }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M23.6672 21.6284L18.2225 16.1836C19.5341 14.4363 20.2416 12.3097 20.2382 10.1249C20.2382 4.54115 15.6971 0 10.1249 0C4.55273 0 0 4.54115 0 10.1249C0 15.7087 4.54115 20.2498 10.1249 20.2382C12.3097 20.2416 14.4363 19.5341 16.1836 18.2225L21.6284 23.6672C22.2039 24.1438 23.0475 24.1042 23.5759 23.5759C24.1042 23.0475 24.1438 22.2039 23.6672 21.6284ZM2.89614 10.1249C2.89614 6.13257 6.13257 2.89614 10.1249 2.89614C14.1172 2.89614 17.3537 6.13257 17.3537 10.1249C17.3537 14.1172 14.1172 17.3537 10.1249 17.3537C6.13521 17.3473 2.90252 14.1146 2.89614 10.1249Z"
                        fill={themeColors.color3C3C3C}
                      />
                    </svg>
                  </ButtonIcon>
                )}

                <ButtonIcon
                  aria-label="Login"
                  className="flex"
                  onClick={() => {
                    if (!isLoggedin) {
                      // Dispatch action to open login menu on mobile
                      HeaderDispatch({
                        type: "HEADER",
                        payload: { mobileMenu: false, isMobile: true, selectedMenu: 2 },
                      });
                    } else if (isLoggedin) {
                      router.push("/app/dashboard");
                    }
                  }}>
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
                </ButtonIcon>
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
