"use client";

import AuthFlowContainer from "@/components/web/pages/auth/initial";

export default function AuthPage() {
  return (
    <div className="flex min-h-screen w-full items-start justify-center">
      <div className="w-full max-w-[425px] pt-20 px-6 pb-12">
        <AuthFlowContainer />
      </div>
    </div>
  );
}