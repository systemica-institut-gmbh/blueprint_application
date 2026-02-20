"use client";

// import CookieConsent from "@/components/web/header/cookie-consent";
import WebHeader from "@/components/header/header";
import WebFooter from "@/components/footer/footer";
import Link from "next/link";

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background">
        <WebHeader />
        <div className="border-b border-border"></div>
      </header>
      
      {/* Main content area - flex-1 to take remaining space */}
      <main className="flex-1 relative">
        {children}
      </main>
      
      {/* Footer with same background as header, moved up more on mobile */}
      <footer className="bg-background border-t border-gray-200 relative z-40 -mt-24 md:-mt-20">
        <div className="container mx-auto">
          <WebFooter />
        </div>
      </footer>
    </div>
  );
}