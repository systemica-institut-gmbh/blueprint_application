import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme/theme-provider";
import TanStackProvider from "@/contexts/Tanstack.context";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

import { Inter_Tight } from "next/font/google";
import { AuthProvider } from "@/contexts/Auth.context";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Blueprint Application",
  description: "Boilerplate for blueprint application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={interTight.variable}>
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
              {children}
            </AuthProvider>
          </ThemeProvider>
        </TanStackProvider>
      </body>
    </html>
  );
}