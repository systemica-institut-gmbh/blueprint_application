"use client";

import { AuthContext } from "@/contexts/Auth.context";
import useApi from "@/hooks/use-api";
import { useContext, useEffect } from "react";

export default function MollieRedirectPage() {
  const { state } = useContext(AuthContext);
  const apiRequest = useApi();
  useEffect(() => {
    if (!state?.accessToken) return;
    (async () => {
      const { data } = await apiRequest.get("/payments/mollie/redirect", {
        headers: {
          "x-access-token": state?.accessToken,
        },
      });
      console.log(data);
    })();
  }, [state?.accessToken]);
  return <div>MollieRedirectPage</div>;
}
