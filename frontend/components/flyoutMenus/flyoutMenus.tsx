import React, { useContext, useRef } from "react";
import IconButton from "@blueprint/frontend/components/iconButton/iconButton";
import Link from "next/link";
import { themeColors } from "constants/colorCodes";
import { HeaderContext } from "context/header.context";
import { AuthContext } from "context/auth.context";
import { useRouter } from "next/router";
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
    return router.push("/app/cms");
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
            <IconButton
              aria-label="close"
              className="absolute top-0 right-0 px-4 py-4"
              onClick={() => {
                HeaderDispatch({
                  type: "HEADER",
                  payload: { mobileMenu: false, isMobile: false, selectedMenu: 0 },
                });
              }}
            >
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.875 4.125L4.125 17.875" stroke={themeColors.color3C3C3C} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M17.875 17.875L4.125 4.125" stroke={themeColors.color3C3C3C} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </IconButton>
            <div className="pt-12">
              {HeaderState?.mobileMenu && (
                <ul className="flex flex-col items-start">
                  {/* Render page links in the mobile menu */}
                  <li className={`mb-6 text-color3C3C3C hover:text-colorD91A32`}>
                    {pageLinks?.map((item) => (
                      <Link key={item.href} className="text-2xl font-bold" href={item?.href}>
                        {item.text}
                      </Link>
                    ))}
                  </li>
                </ul>
              )}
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
