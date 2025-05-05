"use client";

import SigninFlowSteps from "@/components/web/pages/auth/signin";

export default function SigninPage() {

    return (
        <div className="flex min-h-screen w-full items-start justify-center mt-24 p-6 md:p-10">
            <div className="w-[348px] max-w-sm">
                <SigninFlowSteps />
            </div>
        </div>
    );
}