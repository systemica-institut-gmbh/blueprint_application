import "../../blueprint/frontend/styles/globals.css";
import "../../blueprint/frontend/styles/custom.css";
import "../styles/custom.css";
import type { AppProps } from "next/app";
import { Toaster } from "react-hot-toast";
import Head from "next/head";
import { ThemeProvider, createTheme } from "@mui/material";
import { themeColors } from "constants/colorCodes";
import { HeaderProvider } from "context/header.context";
import { AuthProvider } from "context/auth.context";
import { CMSProvider } from "context/cms.context";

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

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider theme={theme}>
      <Toaster position="top-right" />
      <Head>
        <meta charSet="utf-8" />
        <link rel="icon" href="/favicon.svg" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <meta name="description" content={process?.env?.NEXT_PUBLIC_APP_NAME} />
        <title>{process?.env?.NEXT_PUBLIC_APP_NAME}</title>
      </Head>
      <AuthProvider>
        <HeaderProvider>
          <CMSProvider>
            <Component {...pageProps} />
          </CMSProvider>
        </HeaderProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
