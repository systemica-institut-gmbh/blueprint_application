"use client";

import { useContext, useEffect, useState } from "react";
import { Box } from "@mui/material";
import { HeaderContext } from "context/header.context";
import Header from "components/header/header";
import Footer from "components/footer/footer";
import Sidebar from "components/sidebar/sidebar";
import SchedulingHeader from "components/header/headerScheduling";
import SchedulingFooter from "components/footer/footerScheduling";

/**
 * Layout component to provide a common structure with Header and Footer.
 *
 * @param {Object} props - Component props.
 * @param {React.ReactNode} props.children - Child components to render within the layout.
 *
 * @returns {JSX.Element} The rendered layout with Header, children, and Footer.
 */
export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Context for managing header state and dispatching actions
  const { state: HeaderState } = useContext(HeaderContext) || {
    state: { isMobile: true },
  };
  return (
    <>
      <Header />
      {!HeaderState?.isMobile && (
        <div className="flex pt-20 sm:pt-40 md:pt-40 lg:pt-40">
          <div className="main-content">{children}</div>
        </div>
      )}
      <Footer />
    </>
  );
};

/**
 * AdminLayout component to provide a common structure with Sidebar for admin pages.
 *
 * @param {Object} props - Component props.
 * @param {React.ReactNode} props.children - Child components to render within the layout.
 *
 * @returns {JSX.Element} The rendered layout with Sidebar and main content area.
 */
export const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hasRemoveMargin, setHasRemoveMargin] = useState(false);

  useEffect(() => {
    const mainContent = document.querySelector(".main-content");
    const hasClass = mainContent?.querySelector(".removeMargin");
    setHasRemoveMargin(!!hasClass);
  }, [children]);

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { sm: `calc(100% - ${250}px)` },
        }}>
        <div className={`${hasRemoveMargin ? "schedule-app-main-content" : "app-main-content"}`}>
          <div className={`main-content ${hasRemoveMargin ? "no-max-width" : ""}`}>{children}</div>
        </div>
      </Box>
    </Box>
  );
};

/**
 * Layout component to provide a common structure with Header and Footer.
 *
 * @param {Object} props - Component props.
 * @param {React.ReactNode} props.children - Child components to render within the layout.
 *
 * @returns {JSX.Element} The rendered layout with Header, children, and Footer.
 */
export const AuthLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Context for managing header state and dispatching actions
  const { state: HeaderState } = useContext(HeaderContext) || {
    state: { isMobile: true },
  };
  return (
    <>
      <Header showLinks={false} showSearch={false} />
      {!HeaderState?.isMobile && (
        <div className="flex pt-20 sm:pt-40 md:pt-40 lg:pt-40">
          <div className="auth-content">{children}</div>
        </div>
      )}
      {/* <Footer authFooter={true} /> */}
    </>
  );
};

/**
 * Layout component to provide a common structure with Header and Footer.
 *
 * @param {Object} props - Component props.
 * @param {React.ReactNode} props.children - Child components to render within the layout.
 *
 * @returns {JSX.Element} The rendered layout with Header, children, and Footer.
 */
export const SchedulingLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Context for managing header state and dispatching actions
  const { state: HeaderState } = useContext(HeaderContext) || {
    state: { isMobile: true },
  };
  return (
    <>
      <SchedulingHeader />
      {!HeaderState?.isMobile && (
        <div className="flex pt-20">
          <div className="main-content">{children}</div>
        </div>
      )}
      <SchedulingFooter />
    </>
  );
};