import React, { useContext, useState } from "react";
import { AppBar, Box, Drawer, Toolbar } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { CMSContext } from "context/cms.context";
import { themeColors } from "constants/colorCodes";
import IconButton from "@blueprint/frontend/components/iconButton/iconButton";
import SidebarDrawer from "./drawer";

const Sidebar = () => {
  const drawerWidth = 240;
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const { state: CMSState } = useContext(CMSContext) || { state: { isPageSetOrKit: "" } };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <>
      <div className="sm:hidden">
        <AppBar // Mobile app header
          position="fixed"
          sx={{
            width: { sm: `calc(100% - ${drawerWidth}px)` },
            ml: { sm: `${drawerWidth}px` },
            bgcolor: "white",
            color: themeColors?.color3C3C3C,
            boxShadow: "unset",
          }}
        >
          <Toolbar>
            <IconButton aria-label="open drawer" onClick={handleDrawerToggle} className="mr-3 sm:hidden pt-1 text-color3C3C3C">
              <MenuIcon />
            </IconButton>
            <Link href={"/"} className="sm:hidden">
              <Image src={"/logo.svg"} alt="Logo" width={67} height={20} />
            </Link>
            <IconButton aria-label="Login" className="ml-auto sm:hidden" onClick={() => router.push("/app/logout")}>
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
            </IconButton>
          </Toolbar>
        </AppBar>
      </div>

      {(CMSState?.isPageSetOrKit === null || CMSState?.isPageSetOrKit || mobileOpen) && (
        <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }} aria-label="mailbox folders">
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{ keepMounted: true }}
            sx={{ "display": { xs: "block", sm: "none" }, "& .MuiDrawer-paper": { boxSizing: "border-box", width: drawerWidth } }}
          >
            <SidebarDrawer />
          </Drawer>
          <Drawer
            variant="permanent"
            sx={{ "display": { xs: "none", sm: "block" }, "& .MuiDrawer-paper": { boxSizing: "border-box", width: drawerWidth } }}
            open
          >
            <SidebarDrawer />
          </Drawer>
        </Box>
      )}
    </>
  );
};

export default Sidebar;
