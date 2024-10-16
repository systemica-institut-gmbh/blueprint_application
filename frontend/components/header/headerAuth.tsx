import { useCallback, useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import jwt from "jsonwebtoken";
import { useRouter } from "next/router";
import Image from "next/image";
import { HeaderContext } from "context/header.context";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import ButtonIcon from "@blueprint/frontend/components/button/buttonIcon";
import { LoginIcon } from "@blueprint/frontend/components/icons/icons";
import FlyoutMenus from "components/flyoutMenus/flyoutMenus";
import { TokenPayload } from "@shared/interfaces/contextInterface";

/**
 * HeaderAuth component renders the site's header, including navigation links and action buttons.
 *
 * @returns {JSX.Element} The rendered header component.
 */
const HeaderAuth: React.FC = () => {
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

  const submenuRef = useRef<HTMLDivElement | null>(null); // Ref to track submenu visibility
  let lastScrollY = 0; // Variable to store the last scroll position

  // Context for managing header state and dispatching actions
  const { dispatch: HeaderDispatch } = useContext(HeaderContext) || {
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
            payload: { mobileMenu: false, isMobile: false, subMenuContent: item?.subMenuContent || null },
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
            payload: { mobileMenu: false, isMobile: false, subMenuContent: item?.subMenuContent || null },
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
            payload: { isMobile: false, subMenuContent: null },
          });
        }
      }
    },
    [hoverTimeout]
  );

  return (
    <>
      <div className="d-header-wrap">
        <header className={`d-header-landing clearfix ${isVisible ? "fade-in" : "fade-out"}`}>
          <div className="wrap flex justify-between h-52 items-center">
            <div className="title flex">
              <ButtonIcon
                aria-label="menu"
                className="p-0 mr-3 block lg:hidden"
                onClick={() => {
                  // Dispatch action to open mobile menu
                  HeaderDispatch({
                    type: "HEADER",
                    payload: { mobileMenu: true, isMobile: true },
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

            <div className="text-right">
              {/* Desktop options */}
              <div className="flex xs:hidden sm:block">
                <div className="flex flex-row justify-between">
                  <ButtonIcon
                    aria-label={isLoggedin ? "Profil On header" : "Login"}
                    className="p-0 flex h-[52px]"
                    onMouseEnter={() => setHoveredBtn({ hilfe: false, login: true })}
                    onMouseLeave={() => setHoveredBtn({ hilfe: false, login: false })}
                    onClick={() => {
                      router.push(isLoggedin ? "/app/dashboard" : "/login");
                    }}>
                    <LoginIcon color={hoveredBtn.login ? themeColors.colorD91A32 : themeColors.color707070} className="mr-1" width="16" height="16" />
                    <p className={`text-base ${hoveredBtn.login ? "text-colorD91A32" : "text-color707070 hover:text-colorD91A32"} font-medium`}>
                      {isLoggedin ? "Ihr Konto" : "Anmelden"}
                    </p>
                  </ButtonIcon>
                </div>
              </div>

              {/* Mobile options */}
              <div className="flex xs:flex-wrap sm:hidden">
                <ButtonIcon
                  aria-label="Login"
                  className="flex"
                  onClick={() => {
                    if (!isLoggedin) {
                      router.push("/login");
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
      <FlyoutMenus isVisibleMenu={isVisibleMenu} setIsVisibleMenu={setIsVisibleMenu} submenuRef={submenuRef} />
    </>
  );
};

export default HeaderAuth;
