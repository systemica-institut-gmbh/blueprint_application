"use client";

import { ReactNode, useEffect, useState } from "react";
import { ThemeProvider, createTheme, Theme } from "@mui/material";

import "../../blueprint/frontend/styles/globals.css";
import "../../blueprint/frontend/styles/custom.css";
import "@mdxeditor/editor/dist/style.css";
import "react-multi-date-picker/styles/colors/red.css";
import "../styles/custom.css";
import { Toaster } from "@blueprint/frontend/components/toast/toast";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import { HeaderProvider } from "context/header.context";
import { AuthProvider } from "context/auth.context";
import { CMSProvider } from "context/cms.context";
import { TicketProvider } from "context/ticket.context";
import { SchedulingProvider } from "context/scheduling.context";
import CookieConsent from "components/cookieConsent/cookieConsent";

export default function RootLayout({ children }: { children: ReactNode }) {
    const isMaintenance = process.env.NEXT_PUBLIC_MAINTENANCE_MODE === "true";

    useEffect(() => {
        if (isMaintenance) {
            window.location.href = process.env.NEXT_PUBLIC_MAINTENANCE_URL || "";
        }
    }, [isMaintenance]);

    if (isMaintenance) {
        return null;
    }

    const [theme, setTheme] = useState<Theme | null>(null); // Fixing the state type to Theme | null

    useEffect(() => {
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
        setTheme(theme); // This will now work because the type is set correctly
    }, []);

    if (!theme) return null; // Prevent rendering until theme is available

    return (
        <html lang="en">
            <head>
                <meta charSet="utf-8" />
                <link rel="icon" href="/favicon.ico" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="description" content={process?.env?.NEXT_PUBLIC_APP_NAME} />
                <title>{process?.env?.NEXT_PUBLIC_APP_NAME}</title>
            </head>
            <body>
                <ThemeProvider theme={theme}>
                    <Toaster position="top-right" />
                    <CookieConsent />
                    <AuthProvider>
                        <HeaderProvider>
                            <CMSProvider>
                                <TicketProvider>
                                    <SchedulingProvider>
                                        <>{children}</>
                                    </SchedulingProvider>
                                </TicketProvider>
                            </CMSProvider>
                        </HeaderProvider>
                    </AuthProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
