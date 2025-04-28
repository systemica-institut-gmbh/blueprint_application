"use client";

import { IOwnerUserDropDown } from "@blueprint/shared/interfaces/ticket/ticketInterface";
import TicketForm from "./ticketForm";

export default function TicketPageView({
  userData,
  owner = false,
  ownerData = [],
  creatorData = [],
}: {
  userData: {
    email: string;
    _id: string;
    nachname: string;
    vorname: string;
    logo: string;
  };
  owner?: boolean;
  ownerData?: IOwnerUserDropDown[];
  creatorData?: IOwnerUserDropDown[];
}) {
  return (
    <section>
      <div className="max-w-2xl mx-auto pb-32">
        <TicketForm
          creatorData={creatorData}
          ownerData={ownerData}
          owner={owner}
          userData={userData}
        />
      </div>
    </section>
  );
}
