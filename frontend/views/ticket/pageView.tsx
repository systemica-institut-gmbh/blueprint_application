import H1 from "@blueprint/frontend/components/h1/h1";
import TicketForm from "@blueprint/frontend/components/ticketForm/ticketForm";


interface IOwnerUser {
  label: string,
  value: string
}

export default function TicketPageView({
  userData,
  owner = false,
  ownerData = []
}: {
  userData: { email: string };
  owner?: boolean;
    ownerData?: IOwnerUser[]
}){


  console.log({ownerData})

  return (
    <section>
      <div className="max-w-2xl mx-auto pb-32">
        <H1 text="Ticket erstellen" className="mb-8" />
        <TicketForm ownerData={ownerData} owner={owner} userData={userData} />
      </div>
    </section>
  );
}
