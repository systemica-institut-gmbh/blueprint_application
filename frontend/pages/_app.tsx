import "../../blueprint/frontend/styles/globals.css";
import "../../blueprint/frontend/styles/custom.css";
import "@mdxeditor/editor/style.css";
import "../styles/custom.css";
import type { AppProps } from "next/app";
import { Toaster } from "@blueprint/frontend/components/toast/toast";
import Head from "next/head";
import { ThemeProvider, createTheme } from "@mui/material";
import { themeColors } from "constants/colorCodes";
import { HeaderProvider } from "context/header.context";
import { AuthProvider } from "context/auth.context";
import { CMSProvider } from "context/cms.context";
import CookieBox from "components/cookieBox/cookieBox";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { KitItem, PageJsonItem, PageSettingValues } from "@shared/interfaces/cmsInterface";
import { getByUrlTxtService } from "services/cms/cmsService";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { AxiosError } from "axios";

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
  const router = useRouter();
  const { pageType, id } = router.query;

  // State variables
  const [pageJson, setPageJson] = useState<PageJsonItem[] | null>(null);
  const [pageSettings, setPageSettings] = useState<PageSettingValues | null>(null);
  const [isPageExist, setIsPageExist] = useState<boolean | null | undefined>(false);
  const [metaPicture, setMetaPicture] = useState<string>("");

  /**
   * Effect hook to fetch data when the pageType or id changes.
   */
  useEffect(() => {
    const validPageTypes = ["blog", "help", "n"];

    if (validPageTypes.includes(pageType as string) && id) {
      const fetchData = async () => {
        try {
          const response = await getByUrlTxtService({
            urlTxt: id,
          });
          const responseData = response?.data?.data;

          if (responseData && responseData?.page) {
            let kit: Array<{
              component: string;
              title: string;
              componentArr: any;
            }> = [];

            if (Array.isArray(responseData?.kit)) {
              kit = responseData.kit.map(({ componentName, componentArr, componentObj }: KitItem) => {
                return {
                  component: componentName,
                  componentArr: componentArr ? JSON.parse(componentArr) : null,
                  componentObj: componentObj ? JSON.parse(componentObj) : null,
                };
              });
            }

            if (responseData?.picture) {
              const [_, base64String] = responseData?.picture?.split(":data");
              if (base64String) {
                setMetaPicture("data" + base64String);
              }
            }

            delete responseData?.kit;
            delete responseData?._id;
            setPageJson(kit);
            setPageSettings(responseData);
            setIsPageExist(true);
          } else {
            setIsPageExist(null);
          }
        } catch (error) {
          setIsPageExist(null);
          errorResponseApiHandler(error as AxiosError, router);
        }
      };

      fetchData();
    }
  }, [id, pageType, router]);

  return (
    <ThemeProvider theme={theme}>
      <Toaster position="top-right" />
      <CookieBox />
      <Head>
        <meta charSet="utf-8" />
        <link rel="icon" href="/favicon.svg" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <title>{`${process?.env?.NEXT_PUBLIC_APP_NAME} ${pageSettings?.page ? ` - ${pageSettings?.page}` : ""}`}</title>
        {pageSettings?.metaTitle && <meta name="title" content={pageSettings?.metaTitle} />}
        {pageSettings?.metaDesc && <meta name="description" content={pageSettings?.metaDesc} />}
        {pageSettings?.metaKeywords && <meta name="keywords" content={pageSettings?.metaKeywords.join(", ")} />}
        {pageSettings?.structuredData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: pageSettings.structuredData }} />}
        {pageSettings?.indexPage && <link rel="canonical" href={window.location.href} />}
        {pageSettings?.metaTitle && <meta property="og:title" content={pageSettings?.metaTitle} />}
        {pageSettings?.metaDesc && <meta property="og:description" content={pageSettings?.metaDesc} />}
        {metaPicture && <meta property="og:image" content={metaPicture} />}
        {pageSettings?.metaTitle && <meta name="twitter:title" content={pageSettings?.metaTitle} />}
        {pageSettings?.metaDesc && <meta name="twitter:description" content={pageSettings?.metaDesc} />}
        {metaPicture && <meta name="twitter:image" content={metaPicture} />}
      </Head>
      <AuthProvider>
        <HeaderProvider>
          <CMSProvider>
            <Component {...pageProps} pageJson={pageJson} isPageExist={isPageExist} />
          </CMSProvider>
        </HeaderProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
