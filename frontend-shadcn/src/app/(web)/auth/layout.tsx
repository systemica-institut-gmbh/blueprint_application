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

    return <>{children}</>;
}