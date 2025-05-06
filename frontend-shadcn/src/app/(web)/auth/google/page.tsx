"use client";

import GoogleFlow from "@/components/web/pages/auth/google";
import { Suspense } from "react";

export default function SigninPage() {

    return (
        <Suspense fallback={null}>
            <div className="flex min-h-screen w-full items-start justify-center mt-24 p-6 md:p-10">
                <div className="w-[348px] max-w-sm">
                    <GoogleFlow />
                </div>
            </div>
        </Suspense>
    );
}