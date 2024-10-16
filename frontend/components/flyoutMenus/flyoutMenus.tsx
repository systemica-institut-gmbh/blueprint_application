import React, { useContext, useState, useEffect } from "react";
import { useRouter } from "next/router";
import ButtonIcon from "@blueprint/frontend/components/button/buttonIcon";
import { CancelIcon, ChevronIcon } from "@blueprint/frontend/components/icons/icons";
import { themeColors } from "constants/colorCodes";
import { HeaderContext } from "context/header.context";
import { FlyoutMenusProps } from "@shared/interfaces/headerInterface";
import { headerPageLinks } from "constants/pageLinks";

/**
 * FlyoutMenus component displays various flyout menus based on the selected menu state.
 *
 * @component
 * @param {Object} props - The component properties.
 * @returns {JSX.Element} - The rendered flyout menus component.
 */
const FlyoutMenus: React.FC<FlyoutMenusProps> = ({ isVisibleMenu, setIsVisibleMenu, submenuRef }) => {
  // Used for navigating between pages
  const router = useRouter();
  const [minHeight, setMinHeight] = useState("0px"); // Stores the height of the submenu to manage transitions
  const [subMenuOpen, setSubMenuOpen] = useState(false);

  // Access header state and dispatch from HeaderContext
  const { state: HeaderState, dispatch: HeaderDispatch } = useContext(HeaderContext) || {
    state: {},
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
   * Handles the mouse leave event for the submenu,
   * closes the menu and resets header state if the user is on a specific menu (like login or register).
   */
  const handleMouseLeave = () => {
    setIsVisibleMenu(false);
    HeaderDispatch({
      type: "HEADER",
      payload: { isMobile: false, subMenuContent: null },
    });
  };

  const handleSubmenuClick = (item: any) => {
    if (item.subMenuContent?.items?.length > 0 || item.subMenuContent?.customMenu) {
      console.log("true", true);
      setSubMenuOpen(true);
      HeaderDispatch({
        type: "HEADER",
        payload: { ...HeaderState, subMenuContent: item.subMenuContent },
      });
    } else {
      router.push(item.href);
    }
  };

  const subMenuLayout = () => {
    return (
      <>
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
                      payload: { mobileMenu: false, isMobile: false },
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
      </>
    );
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
                if (!subMenuOpen) {
                  HeaderDispatch({
                    type: "HEADER",
                    payload: { mobileMenu: false, isMobile: false },
                  });
                } else {
                  setSubMenuOpen(false);
                }
              }}>
              <CancelIcon color={themeColors.color3C3C3C} />
            </ButtonIcon>
            {/* Render mobile menu links */}
            <div className="mt-12 menus-scroll">
              {HeaderState?.mobileMenu && headerPageLinks?.length > 0 && !subMenuOpen && (
                <>
                  <ul className="flex flex-col items-start">
                    {/* Render page links in the mobile menu */}
                    {headerPageLinks.map((item) => {
                      return (
                        <li
                          key={item.href}
                          className={`flex justify-between items-center mb-2 interFonts leading-[39px] font-bold text-[28px] text-color3C3C3C hover:text-colorD91A32 w-full`}
                          onClick={() => {
                            handleSubmenuClick(item);
                          }}>
                          <span>{item.text}</span>
                          {(item?.subMenuContent?.customMenu || (item?.subMenuContent?.items?.length && item?.subMenuContent?.items.length > 0)) && (
                            <ChevronIcon color={themeColors.color3C3C3C} width="18" height="18" />
                          )}
                        </li>
                      );
                    })}
                  </ul>
                  {/* Render Help and Login links if no specific menu is selected */}
                  <ul className="flex flex-col items-start">
                    <li
                      className={`mb-2 interFonts leading-[39px] font-bold text-[28px] text-color3C3C3C hover:text-colorD91A32`}
                      onClick={() => {
                        HeaderDispatch({
                          type: "HEADER",
                          payload: { mobileMenu: false, isMobile: false },
                        });
                        router.push("/hilfe");
                      }}>
                      Hilfe
                    </li>
                    <li
                      className={`mb-2 interFonts leading-[39px] font-bold text-[28px] text-color3C3C3C hover:text-colorD91A32`}
                      onClick={() => {
                        HeaderDispatch({
                          type: "HEADER",
                          payload: { mobileMenu: false, isMobile: false },
                        });
                        router.push("/login");
                      }}>
                      Anmelden
                    </li>
                  </ul>
                </>
              )}

              {subMenuOpen && subMenuLayout()}

              {/* Legal links at the bottom */}
              <div className="pb-2 absolute bottom-0 over">
                <p className="text-md text-color3C3C3C font-medium text-left">
                  © {process?.env?.NEXT_PUBLIC_APP_NAME} Hausverwaltungsgesellschaft mbH. Alle Rechte vorbehalten.
                </p>
                <div className="flex flex-col pr-4 pt-4">
                  <span
                    className="cursor-pointer text-md text-color707070 font-normal text-left pr-12"
                    onClick={() => {
                      HeaderDispatch({
                        type: "HEADER",
                        payload: { mobileMenu: false, isMobile: false },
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
                        payload: { mobileMenu: false, isMobile: false },
                      });
                      router.push("/n/Impressum-und-Datenschutz");
                    }}>
                    Impressum und Datenschutz
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop menu content */}
      <div className="blog-modal-section" style={{ visibility: HeaderState?.subMenuContent && !HeaderState?.isMobile ? "visible" : "hidden" }}>
        <div
          ref={submenuRef}
          className={`blog-modal-container ${isVisibleMenu ? "flyout-enter" : "flyout-exit"}`}
          onMouseLeave={() => handleMouseLeave()}
          style={{ minHeight: minHeight }}>
          <div className="manage-content w-full transition-opacity duration-500 opacity-1 animate-fade-in xl:!p-0">
            <div className="submenu-container">{subMenuLayout()}</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FlyoutMenus;
