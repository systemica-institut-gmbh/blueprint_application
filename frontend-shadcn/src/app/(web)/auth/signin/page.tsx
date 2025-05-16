"use client";

import SigninFlowSteps from "@/components/web/pages/auth/signin";

export default function SigninPage() {

    return (
        <div className="flex min-h-screen w-full items-start justify-center">
            <div className="w-full max-w-[425px] pt-6 px-6 pb-4 sm:pt-20 sm:px-6 sm:pb-12">
                <SigninFlowSteps />
            </div>
        </div>
    );
}