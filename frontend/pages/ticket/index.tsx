import { Layout } from "components/layout/layout";
import { AuthContext } from "context/auth.context";
import { useContext } from "react";
import TicketPageView from "views/ticket/pageView";

export default function Ticket() {
  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: { email: "" } },
  };
  return (
    <Layout>
      <TicketPageView userData={AuthState?.userData as { email: string }} />
    </Layout>
  );
}
