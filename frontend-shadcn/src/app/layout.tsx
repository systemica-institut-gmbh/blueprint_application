import type { Metadata } from "next";
import { ThemeProvider } from "@/components/shared/theme/theme-provider";
import TanStackProvider from "@/contexts/Tanstack.context";
import { Toaster } from "@/components/ui/sonner";
import { BreadcrumbProvider } from "@/contexts/Breadcrumb.context";
import "./globals.css";

import { Inter } from "next/font/google";
import { AuthProvider } from "@/contexts/Auth.context";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Blueprint Application",
  description: "Boilerplate for blueprint application",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body suppressHydrationWarning className="font-sans antialiased">
        <TanStackProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange
          >
            <Toaster />
            <AuthProvider>
              <BreadcrumbProvider excludeSegments={["dashboard"]}>
                {children}
              </BreadcrumbProvider>
            </AuthProvider>
          </ThemeProvider>
        </TanStackProvider>
      </body>
    </html>
  );
}
