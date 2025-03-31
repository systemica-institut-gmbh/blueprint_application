"use client";

import React, { useContext, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AppBar, Box, Drawer, Toolbar } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import SidebarDrawer from "./drawer";
import ButtonIcon from "@blueprint/frontend/components/button/buttonIcon";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import { CMSContext } from "context/cms.context";

/**
 * Sidebar component that displays a responsive sidebar for navigation.
 * Includes a mobile AppBar with a menu icon and a login button.
 * Handles drawer opening and closing for mobile and desktop views.
 */
const Sidebar = () => {
  // Width of the drawer
  const drawerWidth = 250;

  // Router instance for navigation
  const router = useRouter();

  // State for mobile drawer open/closed
  const [mobileOpen, setMobileOpen] = useState(false);

  // Context for CMS state
  const { state: CMSState } = useContext(CMSContext) || { state: { isPageSetOrKit: "" } };

  /**
   * Toggles the mobile drawer open/closed state.
   */
  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <>
      {/* Mobile app header */}
      <div className="sm:hidden">
        <AppBar
          position="fixed"
          sx={{
            width: { sm: `calc(100% - ${drawerWidth}px)` },
            ml: { sm: `${drawerWidth}px` },
            bgcolor: "white",
            color: themeColors?.color3C3C3C,
            boxShadow: "unset",
          }}>
          <Toolbar>
            {/* Button to open the drawer on mobile */}
            <ButtonIcon aria-label="open drawer" onClick={handleDrawerToggle} className="mr-3 sm:hidden pt-1 text-color3C3C3C">
              <MenuIcon color={themeColors.colorD91A32} />
            </ButtonIcon>
            {/* Logo link */}
            <Link href={"/"} className="sm:hidden">
              <Image src={"/logo.png"} alt="Logo" width={67} height={20} />
            </Link>
            {/* Login button */}
            <ButtonIcon aria-label="Login" className="ml-auto sm:hidden" onClick={() => router.push("/logout")}>
              <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M8.32617 8.73438L4.06166 13L8.32617 17.2656"
                  stroke={themeColors?.color3C3C3C}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M15.4375 13H4.06549" stroke={themeColors?.color3C3C3C} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path
                  d="M15.4375 21.9375H21.125C21.3405 21.9375 21.5472 21.8519 21.6995 21.6995C21.8519 21.5472 21.9375 21.3405 21.9375 21.125V4.875C21.9375 4.65951 21.8519 4.45285 21.6995 4.30048C21.5472 4.1481 21.3405 4.0625 21.125 4.0625H15.4375"
                  stroke={themeColors?.color3C3C3C}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </ButtonIcon>
          </Toolbar>
        </AppBar>
      </div>

      {/* Drawer for navigation */}
      {(CMSState?.isPageSetOrKit === null || CMSState?.isPageSetOrKit || mobileOpen) && (
        <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }} aria-label="mailbox folders">
          {/* Mobile drawer */}
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{ keepMounted: true }}
            sx={{ "display": { xs: "block", sm: "none" }, "& .MuiDrawer-paper": { boxSizing: "border-box", width: drawerWidth } }}>
            <SidebarDrawer />
          </Drawer>
          {/* drawer for larger screens */}
          <Drawer
            variant="permanent"
            sx={{ "display": { xs: "none", sm: "block" }, "& .MuiDrawer-paper": { boxSizing: "border-box", width: drawerWidth } }}
            open>
            <SidebarDrawer />
          </Drawer>
        </Box>
      )}
    </>
  );
};

export default Sidebar;
