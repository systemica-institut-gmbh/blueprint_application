import "../../blueprint/frontend/styles/globals.css";
import "../../blueprint/frontend/styles/custom.css";
import "@mdxeditor/editor/style.css";
import "react-multi-date-picker/styles/colors/red.css";
import "../styles/custom.css";
import { useEffect } from "react";
import Head from "next/head";
import type { AppProps } from "next/app";
import { ThemeProvider, createTheme } from "@mui/material";
import { themeColors } from "constants/colorCodes";
import { HeaderProvider } from "context/header.context";
import { AuthProvider } from "context/auth.context";
import { CMSProvider } from "context/cms.context";
import { TicketProvider } from "context/ticket.context";
import { SchedulingProvider } from "context/scheduling.context";
import CookieBox from "components/cookieBox/cookieBox";
import { Toaster } from "@blueprint/frontend/components/toast/toast";

/**
 * Custom theme configuration for Material-UI.
 */
const theme = createTheme({
  palette: {
    primary: {
      main: themeColors.color3C3C3C,
    },
  },
  typography: {
    button: {
      textTransform: "none",
    },
  },
});

/**
 * The main App component that wraps around all pages.
 *
 * This component sets up global styles, theme, and context providers for the application.
 *
 * @param {AppProps} props - The properties passed to the component.
 * @returns {JSX.Element} The rendered App component.
 */
export default function App({ Component, pageProps }: AppProps) {
  const isMaintenance = process.env.NEXT_PUBLIC_MAINTENANCE_MODE === "true";

  useEffect(() => {
    if (isMaintenance) {
      window.location.href = process.env.NEXT_PUBLIC_MAINTENANCE_URL || "";
    }
  }, [isMaintenance]);

  if (isMaintenance) {
    return null;
  }

  return (
    <ThemeProvider theme={theme}>
      <Toaster position="top-right" />
      <CookieBox />
      <Head>
        <meta charSet="utf-8" />
        <link rel="icon" href="/favicon.svg" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={process?.env?.NEXT_PUBLIC_APP_NAME} />
        <title>{process?.env?.NEXT_PUBLIC_APP_NAME}</title>
      </Head>
      <AuthProvider>
        <HeaderProvider>
          <CMSProvider>
            <TicketProvider>
              <SchedulingProvider>
                <Component {...pageProps} />
              </SchedulingProvider>
            </TicketProvider>
          </CMSProvider>
        </HeaderProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
