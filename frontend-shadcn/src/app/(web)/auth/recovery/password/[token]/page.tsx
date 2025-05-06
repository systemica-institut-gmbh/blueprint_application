"use client";

import ResetPassword from "@/components/web/pages/auth/recovery/password";

export default function ResetPasswordPage() {
    return (
        <div className="flex min-h-screen w-full items-start justify-center mt-24 p-6 md:p-10">
            <div className="w-[348px] max-w-sm">
                <ResetPassword />
            </div>
        </div>
    );
}