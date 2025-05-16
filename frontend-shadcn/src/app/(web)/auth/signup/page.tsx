"use client";

import SignupFlowSteps from "@/components/web/pages/auth/signup";

export default function SignupPage() {

    return (
        <div className="flex min-h-screen w-full items-start justify-center mt-24 p-6 md:p-10">
            <div className="w-[348px] max-w-sm">
                <SignupFlowSteps />
            </div>
        </div>
    );
}