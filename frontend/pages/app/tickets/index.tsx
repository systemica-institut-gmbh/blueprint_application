import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";
import TicketList from "views/ticket/list";

function Ticket() {
  return (
    <PrivateRoute
      allowedRoles={
        [1, 2, 3] /* Admin, super admin and User role can access this route */
      }
    >
      <AdminLayout>
        <Breadcrumbs breadcrumbs={[{ href: "/tickets", text: "Tickets" }]} />
        {/* Title for the ticket page */}
        <div className="flex justify-between items-center xs:mb-4 sm:mb-7">
          <p
            className={`font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts w-full`}
          >
            Tickets
          </p>
        </div>
        <TicketList />
      </AdminLayout>
    </PrivateRoute>
  );
}

export default Ticket;
