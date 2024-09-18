import H1 from "@blueprint/frontend/components/h1/h1";
import TicketForm from "@blueprint/frontend/components/ticketForm/ticketForm";
import { IOwnerUserDropDown } from "@shared/interfaces/ticketinterface";

export default function TicketPageView({
  userData,
  owner = false,
  ownerData = []
}: {
  userData: { email: string };
  owner?: boolean;
  ownerData?: IOwnerUserDropDown[]
}){

  return (
    <section>
      <div className="max-w-2xl mx-auto pb-32">
        <H1 text="Ticket erstellen" className="mb-8" />
        <TicketForm ownerData={ownerData} owner={owner} userData={userData} />
      </div>
    </section>
  );
}
