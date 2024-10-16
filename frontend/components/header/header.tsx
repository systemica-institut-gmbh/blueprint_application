import { useCallback, useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import jwt from "jsonwebtoken";
import { useRouter } from "next/router";
import Image from "next/image";
import { HeaderContext } from "context/header.context";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import ButtonIcon from "@blueprint/frontend/components/button/buttonIcon";
import { LoginIcon, SearchIcon } from "@blueprint/frontend/components/icons/icons";
import FlyoutMenus from "components/flyoutMenus/flyoutMenus";
import { TokenPayload } from "@shared/interfaces/contextInterface";
import { PageLinks } from "@shared/interfaces/headerInterface";

/**
 * Header component renders the site's header, including navigation links and action buttons.
 *
 * @returns {JSX.Element} The rendered header component.
 */
const Header: React.FC = () => {
  // Router instance for navigation
  const router = useRouter();

  const [isVisible, setIsVisible] = useState(true); // visibility of the header
  const [isVisibleMenu, setIsVisibleMenu] = useState(false); // visibility of the flyout menu for smooth transitions
  const [lastHoveredItem, setLastHoveredItem] = useState<string | null>(null); // To track which item was last hovered
  const [hoverTimeout, setHoverTimeout] = useState<NodeJS.Timeout | null>(null); // Timeout reference for delaying flyout menu visibility
  const [isLoggedin, setIsLoggedin] = useState(false); // To track login status
  // State to track which button (Help/Login) is hovered
  const [hoveredBtn, setHoveredBtn] = useState({
    hilfe: false,
    login: false,
  });

  // Fetch help flag from environment variables
  const help = parseInt(process.env.NEXT_PUBLIC_HELP || "0", 10);

  const submenuRef = useRef<HTMLDivElement | null>(null); // Ref to track submenu visibility
  let lastScrollY = 0; // Variable to store the last scroll position

  // Context for managing header state and dispatching actions
  const { state: HeaderState, dispatch: HeaderDispatch } = useContext(HeaderContext) || {
    state: {},
    dispatch: () => {},
  };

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

  // Hook to add/remove the scroll event listener
  useEffect(() => {
    window.addEventListener("scroll", handleScroll); // Add scroll listener
    return () => {
      window.removeEventListener("scroll", handleScroll); // Clean up listener on unmount
    };
  }, []);

  // Check if the user is logged in by validating the token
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

  // Define the page links and their submenus
  const pageLinks: PageLinks[] = [
    {
      text: "subMenu",
      href: "/n/subMenu",
      subMenuContent: {
        items: [
          { href: "/", text: "Model A", subText: "Order", img: "/testsubmenu1.png" },
          { href: "/", text: "Model B", subText: "Learn", img: "/testsubmenu2.png" },
        ],
      },
    },
    {
      text: "Custom Submenu",
      href: "/n/custom",
      subMenuContent: {
        customMenu: <div>Custom HTML/JSX Content for submenu</div>,
      },
    },
  ];

  /**
   * Handles mouse enter event for menu items, shows the flyout menu after a delay
   * @param item The item that is hovered
   */
  const handleMouseEnter = useCallback(
    (item: any) => {
      // Only show if submenu exists
      if (item?.subMenuContent?.items || item?.subMenuContent?.customMenu) {
        if (lastHoveredItem === item.text) {
          setLastHoveredItem(item.text);
          setIsVisibleMenu(true);

          // Dispatch to set the new submenu content
          HeaderDispatch({
            type: "HEADER",
            payload: { mobileMenu: false, isMobile: false, selectedMenu: 6, subMenuContent: item?.subMenuContent || null },
          });
          return;
        }

        // Clear the previous timeout if it exists
        if (hoverTimeout) {
          clearTimeout(hoverTimeout);
        }

        // Set a new timeout to show the menu after a delay
        const timeoutId = setTimeout(() => {
          setLastHoveredItem(item.text); // Update last hovered item and show menu
          setIsVisibleMenu(true);

          // Dispatch to set the new submenu content
          HeaderDispatch({
            type: "HEADER",
            payload: { mobileMenu: false, isMobile: false, selectedMenu: 6, subMenuContent: item?.subMenuContent || null },
          });
        }, 200);

        setHoverTimeout(timeoutId); // Store the timeout ID
      }
    },
    [lastHoveredItem, hoverTimeout]
  );

  /**
   * Handles mouse leave event for menu items, hides the flyout menu
   * @param event The mouse leave event
   */
  const handleMouseLeave = useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      if (hoverTimeout) {
        clearTimeout(hoverTimeout); // Clear the hover timeout
        setHoverTimeout(null); // Reset the timeout reference
      }

      if (submenuRef.current) {
        const relatedTarget = event.relatedTarget; // Get the related target of the mouse leave event

        // Check if the related target is valid and is not part of the submenu
        if (relatedTarget instanceof Node && !submenuRef.current.contains(relatedTarget)) {
          setIsVisibleMenu(false);
          setLastHoveredItem(null);

          // Dispatch to reset the submenu content
          HeaderDispatch({
            type: "HEADER",
            payload: { selectedMenu: 0, isMobile: false, subMenuContent: null },
          });
        }
      }
    },
    [hoverTimeout]
  );

  return (
    <>
      <div className="d-header-wrap">
        <header
          className={`d-header-landing clearfix ${
            HeaderState?.selectedMenu === 0 || HeaderState?.selectedMenu === 6 ? (isVisible ? "fade-in" : "fade-out") : ""
          }`}
          /* style={{
            // Apply bottom border conditionally
            borderBottom: HeaderState?.selectedMenu === 0 || HeaderState?.selectedMenu === 6 ? `1px solid ${themeColors.colorD6D8DC}` : "unset",
          }} */
        >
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
                    className={`flex justify-center items-center pr-8 font-medium text-base leading-[22px] h-[52px] text-color3C3C3C ${
                      router.asPath === item.href && (HeaderState?.selectedMenu === 0 || HeaderState?.selectedMenu === 6)
                        ? "!text-colorD91A32"
                        : "hover:!text-colorD91A32"
                    }`}
                    onMouseEnter={() => handleMouseEnter(item)} // Handle mouse enter
                    onMouseLeave={(event) => handleMouseLeave(event)}>
                    <Link href={router.asPath !== item.href ? item.href : "#"} className={`flex justify-center items-center h-[52px]`}>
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
                      className={`p-0 mr-4 flex h-[52px]`}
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
                      className={`p-0 flex h-[52px]`}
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
      <FlyoutMenus pageLinks={pageLinks} isVisibleMenu={isVisibleMenu} setIsVisibleMenu={setIsVisibleMenu} submenuRef={submenuRef} />
    </>
  );
};

export default Header;
