import React, { useContext, useRef, useState, useEffect } from "react";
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

/**
 * FlyoutMenus component displays various flyout menus based on the selected menu state.
 *
 * @component
 * @param {Object} props - The component properties.
 * @param {Array} props.pageLinks - Array of page link objects containing text and href.
 * @returns {JSX.Element} - The rendered flyout menus component.
 */
const FlyoutMenus: React.FC<{ pageLinks: { text: string; href: string }[] }> = ({ pageLinks }) => {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false); // Track visibility for transitions

  // Context for managing header state and dispatching actions
  const { state: HeaderState, dispatch: HeaderDispatch } = useContext(HeaderContext) || {
    state: {},
    dispatch: () => {},
  };

  const { dispatch: AuthDispatch } = useContext(AuthContext) || {
    dispatch: () => {},
  };

  useEffect(() => {
    setIsVisible(!!HeaderState?.selectedMenu); // Update visibility based on selected menu
  }, [HeaderState?.selectedMenu]);

  /**
   * Handles click on the container, resetting the selected menu in the header state.
   */
  const handleContainerClick = () => {
    HeaderDispatch({
      type: "HEADER",
      payload: { selectedMenu: 0, isMobile: false, subMenuContent: null },
    });
  };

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

      {/* Desktop flyout/menu content */}
      {HeaderState?.selectedMenu && !HeaderState?.isMobile && [1, 2, 3, 4, 5].includes(HeaderState?.selectedMenu) ? (
        <div className="blog-modal-section" onClick={handleContainerClick}>
          <div
            ref={containerRef}
            className={`blog-modal-container ${HeaderState?.selectedMenu === 3 ? "container-register" : ""} ${isVisible ? "flyout-enter" : "flyout-exit"}`}
            onClick={(event) => event.stopPropagation()}
            style={{
              maxHeight: isVisible
                ? HeaderState?.selectedMenu === 1
                  ? "300px"
                  : HeaderState?.selectedMenu === 2 || HeaderState?.selectedMenu === 3
                  ? "440px"
                  : "250px"
                : "0px",
            }}>
            <div className="w-[365px] transition-opacity duration-500 opacity-1 animate-fade-in">{renderMenus()}</div>
          </div>
        </div>
      ) : null}

      {HeaderState?.subMenuContent && !HeaderState?.isMobile && HeaderState?.selectedMenu === 6 ? (
        <div className="blog-modal-section" onClick={handleContainerClick}>
          <div
            ref={containerRef}
            className={`blog-modal-container ${isVisible ? "flyout-enter" : "flyout-exit"}`}
            onClick={(event) => event.stopPropagation()}
            style={{
              justifyContent: "left",
              maxHeight: isVisible && HeaderState?.selectedMenu === 6 ? "350px" : "0px",
            }}>
            <div className="manage-content w-full transition-opacity duration-500 opacity-1 animate-fade-in xl:!p-0">{HeaderState?.subMenuContent}</div>
          </div>
        </div>
      ) : null}
    </>
  );
};

export default FlyoutMenus;
