// src/app/(web)/anmelden/page.tsx
"use client";

import { useRouter } from "next/navigation";
import LoginSelectionScreen from "@/components/web/pages/auth/login-selection";

export default function AnmeldenPage() {
  const router = useRouter();

  const handleSelectOption = (option: 'praxisverwaltung' | 'videosprechstunde' | 'fragebogen') => {
    // Route to different login flows based on selection
    switch (option) {
      case 'praxisverwaltung':
        router.push('/auth/signin?type=praxis');
        break;
      case 'videosprechstunde':
        router.push('/auth/signin?type=video');
        break;
      case 'fragebogen':
        router.push('/auth/signin?type=survey');
        break;
      default:
        router.push('/auth/signin');
    }
  };

  return <LoginSelectionScreen onSelectOption={handleSelectOption} />;
}