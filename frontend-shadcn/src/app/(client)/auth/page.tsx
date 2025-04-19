"use client";

import AuthenticationSteps from "@/components/pages/auth/signup";

export default function AuthPage() {
  return (
    <div className="flex min-h-screen w-full items-start justify-center mt-24 p-6 md:p-10">
      <div className="w-[348px] max-w-sm">
        <AuthenticationSteps />
      </div>
    </div>
  );
}