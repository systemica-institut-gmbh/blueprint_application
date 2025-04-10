import type { Metadata } from "next";
import { ThemeProvider } from "@blueprint/frontend/theme/theme-provider";
import TanStackProvider from "@blueprint/frontend/contexts/Tanstack.context";
import { ProfileProvider } from "@blueprint/frontend/contexts/Profile.context";
import { Toaster } from "@blueprint/frontend/ui/sonner";
import { Inter } from "next/font/google";
import "./globals.css";

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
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
    <html lang="en" suppressHydrationWarning>
      <body className={`${interSans.variable} antialiased`}>
        <TanStackProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange
          >
            <Toaster />
            <ProfileProvider>{children}</ProfileProvider>
          </ThemeProvider>
        </TanStackProvider>
      </body>
    </html>
  );
}
