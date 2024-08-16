import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { ITicket } from "@shared/interfaces/ticketinterface";
import { AxiosError } from "axios";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";
import { themeColors } from "constants/colorCodes";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { getTicketById } from "services/ticket/ticketService";
import TicketMessages from "views/ticket/messages";
import Notes from "views/ticket/notes";

function Ticket() {
  const router = useRouter();
  const { id } = router.query;
  const [ticket, setTicket] = useState<Omit<ITicket, 'creatorId'> | null>(null);
  const [tab, setTab] = useState("messages");

  /**
   * Fetches page data by ID and updates CMS context state.
   * Handles error responses with errorResponseApiHandler.
   */
  async function fetchData() {
    try {
      // Fetch page data using service function.
      const response = await getTicketById(id as string);

      console.log(response);
      if (response?.status === 200) {
        setTicket(response?.data?.data as ITicket);
      }
    } catch (error) {
      // Handle any errors with the errorResponseApiHandler.
      errorResponseApiHandler(error as AxiosError);
    }
  }

  useEffect(() => {
    // Fetch data when pageId changes.
    if (id) {
      fetchData();
    }
  }, [id]);
  return (
    <PrivateRoute
      allowedRoles={
        [1, 2, 3] /* Admin, super admin and User role can access this route */
      }
    >
      <AdminLayout>
        <Breadcrumbs breadcrumbs={[{ href: "/tickets", text: "Tickets" }, {  text: ticket?.ticketId }]} />
        {/* Title for the ticket page */}
        <div className="flex flex-wrap gap-4 justify-between items-center xs:mb-4 sm:mb-7">
          <p
            className={`font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts flex-1`}
          >
            {ticket?.title}
          </p>
          <div className="text-right text-sm">
            <p className="capitalize">Status: {ticket?.status?.replace(/_/g, ' ')}</p>
            {
              ticket?.createdAt && <span className="whitespace-nowrap">
                {new Intl.DateTimeFormat('de-DE', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                  hour12: false,
                }).format(new Date(ticket?.createdAt))}
              </span>
            }
          </div>
        </div>
        <div className="mb-4">
          <ul className="flex text-sm">
            <li className="p-2 border-b cursor-pointer"
              onClick={()=> setTab('messages')}
              style={tab === 'messages' ? {color:  themeColors.colorD91A32, borderColor: themeColors.colorD91A32}: {}}
            >
                Messages
            </li>
            <li className="p-2 border-b cursor-pointer"
              onClick={()=> setTab('notes')}
              style={tab === 'notes' ? {color:  themeColors.colorD91A32, borderColor: themeColors.colorD91A32}: {}}
            >
                Notes
            </li>
          </ul>
        </div>
        {tab === 'messages' && <TicketMessages ticket={ticket} ticketId={ticket?.ticketId} />}
        {tab === 'notes' && <Notes ticketId={ticket?.ticketId} />}
      </AdminLayout>
    </PrivateRoute>
  );
}

export default Ticket;
