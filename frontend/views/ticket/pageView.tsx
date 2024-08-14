import H1 from "@blueprint/frontend/components/h1/h1";
import TicketForm from "@blueprint/frontend/components/ticketForm/ticketForm";

export default function TicketPageView({
  userData,
}: {
  userData: { email: string };
}) {
  const onSubmit = (data: any) => {};
  return (
    <section>
      <div className="max-w-2xl mx-auto pb-32">
        <H1 text="Ticket erstellen" className="mb-8" />
        <TicketForm userData={userData} />
      </div>
    </section>
  );
}
