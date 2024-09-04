import React, { useContext, useRef } from "react";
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

  // Context for managing header state and dispatching actions
  const { state: HeaderState, dispatch: HeaderDispatch } = useContext(HeaderContext) || {
    state: {},
    dispatch: () => {},
  };

  const { dispatch: AuthDispatch } = useContext(AuthContext) || {
    dispatch: () => {},
  };

  /**
   * Handles click on the container, resetting the selected menu in the header state.
   */
  const handleContainerClick = () => {
    HeaderDispatch({
      type: "HEADER",
      payload: { selectedMenu: 0, isMobile: false },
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
              }}
            >
              <CancelIcon color={themeColors.color3C3C3C} />
            </ButtonIcon>
            <div className="pt-12">
              {HeaderState?.mobileMenu && pageLinks?.length > 0 && (
                <ul className="flex flex-col items-start mb-4">
                  {/* Render page links in the mobile menu */}
                  {pageLinks.map((item) => (
                    <li
                      key={item.href}
                      className={`mb-4 interFonts leading-[39px] font-bold text-[32px] text-color3C3C3C hover:text-colorD91A32`}
                      onClick={() => {
                        router.push(item.href);
                      }}
                    >
                      {item.text}
                    </li>
                  ))}
                </ul>
              )}

              {HeaderState?.selectedMenu == 0 && (
                <ul className="flex flex-col items-start">
                  <li
                    className={`mb-4 interFonts leading-[39px] font-bold text-[32px] text-color3C3C3C hover:text-colorD91A32`}
                    onClick={() => {
                      HeaderDispatch({
                        type: "HEADER",
                        payload: { mobileMenu: false, isMobile: false, selectedMenu: 0 },
                      });
                      router.push("/hilfe");
                    }}
                  >
                    Hilfe
                  </li>
                  <li
                    className={`mb-2 interFonts leading-[39px] font-bold text-[32px] text-color3C3C3C hover:text-colorD91A32`}
                    onClick={() => {
                      HeaderDispatch({
                        type: "HEADER",
                        payload: { mobileMenu: false, isMobile: true, selectedMenu: 2 },
                      });
                    }}
                  >
                    Anmelden
                  </li>
                </ul>
              )}

              <div className="pb-6 absolute bottom-0 over">
                <p className="text-md text-color3C3C3C font-medium text-left">
                  © {process?.env?.NEXT_PUBLIC_APP_NAME} Hausverwaltungsgesellschaft. Alle Rechte vorbehalten.
                </p>
                <div className="flex pr-4 pt-4">
                  <span
                    className="cursor-pointer text-md text-color707070 font-normal text-left pr-12"
                    onClick={() => {
                      HeaderDispatch({
                        type: "HEADER",
                        payload: { mobileMenu: false, isMobile: false, selectedMenu: 0 },
                      });
                      router.push("/n/Allgemeine-Geschaeftsbedingungen");
                    }}
                  >
                    Allgemeine Geschäftsbedingungen
                  </span>
                  <span
                    className="cursor-pointer text-md text-color707070 font-normal text-right"
                    onClick={() => {
                      HeaderDispatch({
                        type: "HEADER",
                        payload: { mobileMenu: false, isMobile: false, selectedMenu: 0 },
                      });
                      router.push("/n/Impressum-und-Datenschutz");
                    }}
                  >
                    Impressum und Datenschutz
                  </span>
                </div>
              </div>

              {HeaderState?.isMobile && renderMenus()}
            </div>
          </div>
        </div>
      </div>

      {/* Desktop flyout/menu content */}
      {!HeaderState?.isMobile &&
        (HeaderState?.selectedMenu === 1 ||
          HeaderState?.selectedMenu === 2 ||
          HeaderState?.selectedMenu === 3 ||
          HeaderState?.selectedMenu === 4 ||
          HeaderState?.selectedMenu === 5) && (
          <div className="blog-modal-section" onClick={handleContainerClick}>
            <div ref={containerRef} className={`blog-modal-container container-register`} onClick={(event) => event.stopPropagation()}>
              <div className="w-[365px]">{renderMenus()}</div>
            </div>
          </div>
        )}
    </>
  );
};

export default FlyoutMenus;
