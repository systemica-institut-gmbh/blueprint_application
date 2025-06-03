"use client";

import GoogleFlow from "@/components/web/pages/auth/google";
import { Suspense } from "react";

export default function GooglePage() {
    return (
        <Suspense fallback={null}>
            <GoogleFlow />
        </Suspense>
    );
}