import { Box } from "@mui/material";
import Footer from "components/footer/footer";
import FooterAuth from "components/footer/footerAuth";
import Header from "components/header/header";
import HeaderAuth from "components/header/headerAuth";
import Sidebar from "components/sidebar/sidebar";
import { HeaderContext } from "context/header.context";
import { useContext } from "react";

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
  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { sm: `calc(100% - ${250}px)` },
        }}>
        <div className="app-main-content">
          <div className="main-content">{children}</div>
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
      <HeaderAuth />
      {!HeaderState?.isMobile && (
        <div className="flex pt-20 sm:pt-40 md:pt-40 lg:pt-40">
          <div className="auth-content">{children}</div>
        </div>
      )}
      <FooterAuth />
    </>
  );
};
