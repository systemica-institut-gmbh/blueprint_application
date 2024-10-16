import React, { useContext, useState, useEffect } from "react";
import { useRouter } from "next/router";
import ButtonIcon from "@blueprint/frontend/components/button/buttonIcon";
import { CancelIcon } from "@blueprint/frontend/components/icons/icons";
import { themeColors } from "constants/colorCodes";
import { HeaderContext } from "context/header.context";
import { AuthContext } from "context/auth.context";
import FlyoutLogin from "./flyoutLogin";
import FlyoutSearch from "./flyoutSearch";
import FlyoutRegister from "./flyoutRegister";
import FlyoutForgotPassword from "./flyoutForgotPassword";
import FlyoutTotp from "./flyoutTotp";
import { FlyoutMenusProps } from "@shared/interfaces/headerInterface";

/**
 * FlyoutMenus component displays various flyout menus based on the selected menu state.
 *
 * @component
 * @param {Object} props - The component properties.
 * @param {Array} props.pageLinks - Array of page link objects containing text and href.
 * @returns {JSX.Element} - The rendered flyout menus component.
 */
const FlyoutMenus: React.FC<FlyoutMenusProps> = ({ pageLinks, isVisibleMenu, setIsVisibleMenu, submenuRef }) => {
  // Used for navigating between pages
  const router = useRouter();
  const [minHeight, setMinHeight] = useState("0px"); // Stores the height of the submenu to manage transitions

  // Access header state and dispatch from HeaderContext
  const { state: HeaderState, dispatch: HeaderDispatch } = useContext(HeaderContext) || {
    state: {},
    dispatch: () => {},
  };

  // Access AuthContext to dispatch authentication actions
  const { dispatch: AuthDispatch } = useContext(AuthContext) || {
    dispatch: () => {},
  };

  // useEffect to dynamically calculate submenu height when it's visible or the content changes
  useEffect(() => {
    if (isVisibleMenu && submenuRef.current) {
      const height = submenuRef.current.scrollHeight; // Get the scrollable height of the submenu
      setMinHeight(`${height}px`); // Update the minHeight for smooth transition
    } else {
      setMinHeight("0px"); // Collapse the menu when it's not visible
    }
  }, [isVisibleMenu, HeaderState?.subMenuContent]);

  /**
   * Sets authentication data and redirects to the appropriate page.
   *
   * @param {Object} responseData - The response data from authentication.
   */
  const setAuthandRedirects = (responseData: any) => {
    localStorage.setItem(`${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-token`, responseData?.token);
    localStorage.setItem(`${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-user-data`, JSON.stringify(responseData));

    AuthDispatch({
      type: "LOGIN",
      payload: {
        isLoggedin: true,
        userData: responseData,
        roleData: responseData?.roleId,
      },
    });

    HeaderDispatch({
      type: "INITIAL_STATE",
    });

    // Redirect based on user role and information
    return router.push("/app/dashboard");
  };

  /**
   * Renders the appropriate flyout menu based on the selected menu state.
   *
   * @returns {JSX.Element | null} The rendered flyout menu component.
   */
  const renderMenus = () => {
    switch (HeaderState?.selectedMenu) {
      case 1:
        return <FlyoutSearch />;
      case 2:
        return <FlyoutLogin setAuthandRedirects={setAuthandRedirects} />;
      case 3:
        return <FlyoutRegister setAuthandRedirects={setAuthandRedirects} />;
      case 4:
        return <FlyoutForgotPassword />;
      case 5:
        return <FlyoutTotp setAuthandRedirects={setAuthandRedirects} />;
      default:
        return null;
    }
  };

  /**
   * Handles the mouse leave event for the submenu,
   * closes the menu and resets header state if the user is on a specific menu (like login or register).
   */
  const handleMouseLeave = () => {
    if (HeaderState?.selectedMenu === 6) {
      setIsVisibleMenu(false);
      HeaderDispatch({
        type: "HEADER",
        payload: { selectedMenu: 0, isMobile: false, subMenuContent: null },
      });
    }
  };

  return (
    <>
      {/* Mobile menu content */}
      <div className="header-menus">
        <div className={HeaderState?.mobileMenu || HeaderState?.isMobile ? "showMenuNav" : "hideMenuNav"}>
          <div className="px-4 pt-2">
            <ButtonIcon
              aria-label="close"
              className="absolute top-0 right-0 px-4 py-4"
              onClick={() => {
                HeaderDispatch({
                  type: "HEADER",
                  payload: { mobileMenu: false, isMobile: false, selectedMenu: 0 },
                });
              }}>
              <CancelIcon color={themeColors.color3C3C3C} />
            </ButtonIcon>
            {/* Render mobile menu links */}
            <div className="mt-12 menus-scroll">
              {HeaderState?.mobileMenu && pageLinks?.length > 0 && (
                <ul className="flex flex-col items-start">
                  {/* Render page links in the mobile menu */}
                  {pageLinks.map((item) => (
                    <li
                      key={item.href}
                      className={`mb-2 interFonts leading-[39px] font-bold text-[28px] text-color3C3C3C hover:text-colorD91A32`}
                      onClick={() => {
                        router.push(item.href);
                      }}>
                      {item.text}
                    </li>
                  ))}
                </ul>
              )}

              {/* Render Help and Login links if no specific menu is selected */}
              {HeaderState?.selectedMenu == 0 && (
                <ul className="flex flex-col items-start">
                  <li
                    className={`mb-2 interFonts leading-[39px] font-bold text-[28px] text-color3C3C3C hover:text-colorD91A32`}
                    onClick={() => {
                      HeaderDispatch({
                        type: "HEADER",
                        payload: { mobileMenu: false, isMobile: false, selectedMenu: 0 },
                      });
                      router.push("/hilfe");
                    }}>
                    Hilfe
                  </li>
                  <li
                    className={`mb-1 interFonts leading-[39px] font-bold text-[28px] text-color3C3C3C hover:text-colorD91A32`}
                    onClick={() => {
                      HeaderDispatch({
                        type: "HEADER",
                        payload: { mobileMenu: false, isMobile: true, selectedMenu: 2 },
                      });
                    }}>
                    Anmelden
                  </li>
                </ul>
              )}

              {/* Legal links at the bottom */}
              <div className="pb-6 absolute bottom-0 over">
                <p className="text-md text-color3C3C3C font-medium text-left">
                  © {process?.env?.NEXT_PUBLIC_APP_NAME} Hausverwaltungsgesellschaft. Alle Rechte vorbehalten.
                </p>
                <div className="flex flex-col pr-4 pt-4">
                  <span
                    className="cursor-pointer text-md text-color707070 font-normal text-left pr-12"
                    onClick={() => {
                      HeaderDispatch({
                        type: "HEADER",
                        payload: { mobileMenu: false, isMobile: false, selectedMenu: 0 },
                      });
                      router.push("/n/Allgemeine-Geschaeftsbedingungen");
                    }}>
                    Allgemeine Geschäftsbedingungen
                  </span>
                  <span
                    className="cursor-pointer text-md text-color707070 font-normal text-left pb-2"
                    onClick={() => {
                      HeaderDispatch({
                        type: "HEADER",
                        payload: { mobileMenu: false, isMobile: false, selectedMenu: 0 },
                      });
                      router.push("/n/Impressum-und-Datenschutz");
                    }}>
                    Impressum und Datenschutz
                  </span>
                </div>
              </div>

              {HeaderState?.selectedMenu && HeaderState?.isMobile && [1, 2, 3, 4, 5].includes(HeaderState?.selectedMenu) ? renderMenus() : null}
            </div>
          </div>
        </div>
      </div>

      {/* Desktop menu content */}
      <div
        className="blog-modal-section"
        style={{ visibility: HeaderState?.subMenuContent && !HeaderState?.isMobile && HeaderState?.selectedMenu === 6 ? "visible" : "hidden" }}>
        <div
          ref={submenuRef}
          className={`blog-modal-container ${isVisibleMenu ? "flyout-enter" : "flyout-exit"}`}
          onMouseLeave={() => handleMouseLeave()}
          style={{ minHeight: minHeight }}>
          <div className="manage-content w-full transition-opacity duration-500 opacity-1 animate-fade-in xl:!p-0">
            <div className="submenu-container">
              {HeaderState?.subMenuContent?.customMenu ? (
                <>{HeaderState?.subMenuContent?.customMenu}</>
              ) : (
                HeaderState?.subMenuContent?.items &&
                HeaderState?.subMenuContent?.items?.length > 0 && (
                  <ul className="submenu-items grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {HeaderState?.subMenuContent?.items?.map((item, i) => (
                      <li
                        key={`submenu${i}`}
                        className="flex flex-col items-center cursor-pointer"
                        onClick={() => {
                          HeaderDispatch({
                            type: "HEADER",
                            payload: { mobileMenu: false, isMobile: false, selectedMenu: 0 },
                          });
                          router.push(item.href);
                        }}>
                        <div className="flex flex-col gap-4 items-center">
                          <img src={item.img} alt={item.text} className="h-auto xs:w-[100px] sm:w-[150px]" />
                          <span className="text-color3C3C3C hover:text-colorD91A32 text-center">{item.text}</span>
                          <span className="text-color707070 hover:text-colorD91A32 text-center">{item.subText}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FlyoutMenus;
