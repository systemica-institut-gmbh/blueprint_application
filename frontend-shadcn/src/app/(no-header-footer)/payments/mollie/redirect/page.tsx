"use client";

import PrivateRoute from "@/components/portal/private-route/private-route";
import MollieRedirect from "@/components/web/pages/payments/mollie/redirect";

export default function MollieRedirectPage() {
  return (
    <PrivateRoute>
      <MollieRedirect />
    </PrivateRoute>
  );
}
