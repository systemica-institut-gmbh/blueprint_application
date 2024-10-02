import H1 from "@blueprint/frontend/components/h1/h1";
import TicketForm from "@blueprint/frontend/components/ticketForm/ticketForm";
import { IOwnerUserDropDown } from "@shared/interfaces/ticketinterface";
import H2 from "@blueprint/frontend/components/h2/h2";
import H3 from "@blueprint/frontend/components/h3/h3";

export default function TicketPageView({
  userData,
  owner = false,
  ownerData = [],
  creatorData = [],
}: {
  userData: { email: string, _id: string };
  owner?: boolean;
  ownerData?: IOwnerUserDropDown[];
  creatorData?: IOwnerUserDropDown[];
}) {
  return (
    <section>
      <div className="max-w-2xl mx-auto pb-32">
        <H1 text="Ticket erstellen" className="mb-8" />
        <p className="interFonts text-color3C3C3C font-bold text-xl mb-4 leading-[26px]">Ticketdetails</p>
        <TicketForm creatorData={creatorData} ownerData={ownerData} owner={owner} userData={userData} />
      </div>
    </section>
  );
}
