"use client";

import { AuthContext } from "@/contexts/Auth.context";
import { useRouter } from "next/navigation";
import { useContext, useEffect } from "react";

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { state, isFetching } = useContext(AuthContext);
    const router = useRouter();

    useEffect(() => {
        if (!isFetching && state?.user) {
            router.replace("/dashboard");
        }
    }, [state, isFetching]);

    return (
        <div className="flex min-h-screen w-full items-start justify-center">
            <div className="w-full max-w-[425px] pt-6 px-6 pb-4 sm:pt-20 sm:px-6 sm:pb-12">
                {children}
            </div>
        </div>)
} 