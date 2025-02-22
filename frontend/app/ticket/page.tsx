"use client";

import { useContext } from "react";
import { Layout } from "components/layout/layout";
import { AuthContext } from "context/auth.context";
import TicketPageView from "views/ticket/pageView";

export default function Ticket() {
  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: { email: "", _id: "" } },
  };
  return (
    <Layout>
      <TicketPageView userData={AuthState?.userData as { email: string; _id: string; nachname: string; vorname: string; logo: string }} owner={false} />
    </Layout>
  );
}
