"use client";

import React, { useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ButtonIcon from "@blueprint/frontend/components/button/buttonIcon";
import { CancelIcon, ChevronIcon } from "@blueprint/frontend/components/icons/icons";
import { FlyoutMenusProps, SubMenuItem } from "@blueprint/shared/interfaces/headerInterface";
import { HeaderContext } from "context/header.context";
import { headerPageLinks } from "@blueprint/frontend/constants/pageLinks";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";

/**
 * FlyoutMenus component displays various flyout menus based on the selected menu state.
 *
 * @component
 * @param {Object} props - The component properties.
 * @returns {JSX.Element} - The rendered flyout menus component.
 */
const FlyoutMenus: React.FC<FlyoutMenusProps> = ({ visibleIndex, isAnimating, isLeaving, handleMouseLeave, submenuRefs }) => {
  // Used for navigating between pages
  const router = useRouter();

  const [subMenuOpen, setSubMenuOpen] = useState(false);
  const [submenuHeight, setSubmenuHeight] = useState<number>(0); // Height of the currently visible submenu

  // Access header state and dispatch from HeaderContext
  const { state: HeaderState, dispatch: HeaderDispatch } = useContext(HeaderContext) || {
    state: {},
    dispatch: () => { },
  };

  const handleSubmenuClick = (item: any) => {
    if (item.subMenuContent?.items?.length > 0 || item.subMenuContent?.customMenu) {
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

  // Update submenu height whenever the visible index changes
  useEffect(() => {
    if (visibleIndex !== null && submenuRefs.current[visibleIndex]) {
      const height = submenuRefs.current[visibleIndex]!.scrollHeight; // Get the height of the submenu
      setSubmenuHeight(height); // Update state with the new height
    } else {
      setSubmenuHeight(0); // Reset height if no submenu is visible
    }
  }, [visibleIndex]);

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
              <div className="pb-2 fixed bottom-0 over">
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
      <div className={`blog-modal-section`} style={{ display: visibleIndex !== null || isAnimating ? "block" : "none" }}>
        <div
          className={`blog-modal-container ${visibleIndex !== null && !isLeaving ? "flyout-modal-show" : "flyout-modal-hide"}`}
          style={{
            height: visibleIndex !== null ? submenuHeight : 0,
          }}
          onMouseLeave={handleMouseLeave}>
          {headerPageLinks.map(
            (headerLinkItem, index) =>
              (headerLinkItem?.subMenuContent?.customMenu || (headerLinkItem?.subMenuContent?.items && headerLinkItem?.subMenuContent?.items.length > 0)) && (
                <div
                  key={`header-link-${index}`}
                  ref={(el) => {
                    submenuRefs.current[index] = el;
                  }}
                  className={`blog-li-${index} ${visibleIndex === index ? (isLeaving ? "" : "submenu-show") : "submenu-hide"}`}>
                  <div className="manage-content w-full xl:!p-0">
                    <div className="submenu-container !py-10">
                      {headerLinkItem?.subMenuContent?.customMenu
                        ? headerLinkItem.subMenuContent.customMenu
                        : headerLinkItem?.subMenuContent?.items &&
                        headerLinkItem?.subMenuContent?.items.length > 0 && (
                          <ul className="submenu-items grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                            {headerLinkItem.subMenuContent.items.map((item: SubMenuItem, i: number) => (
                              <li key={`submenu-${i}`} className="flex flex-col items-start cursor-pointer">
                                <div className="flex flex-col gap-4 items-start">
                                  <img src={item.img} alt={item.text} className="h-auto xs:w-[100px] sm:w-[150px]" />
                                  <span className="text-color3C3C3C hover:text-colorD91A32 text-center w-full">{item.text}</span>
                                  <span className="text-color707070 hover:text-colorD91A32 text-center w-full">{item.subText}</span>
                                </div>
                              </li>
                            ))}
                          </ul>
                        )}
                    </div>
                  </div>
                </div>
              )
          )}
        </div>
      </div>
    </>
  );
};

export default FlyoutMenus;
