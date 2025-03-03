"use client";

import DefaultLayout from "@blueprint/frontend/app/layout"; // Import blueprint's layout

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <DefaultLayout>{children}</DefaultLayout>
    );
}
