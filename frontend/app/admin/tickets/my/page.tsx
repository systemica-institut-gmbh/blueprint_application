"use client";

import PrivateRoute from "components/privateRoute/privateRoute";
import { AdminLayout } from "components/layout/layout";
import TicketList from "views/ticket/list";

function MyTicket() {
    return (
        <PrivateRoute
            allowedRoles={
                [1, 2, 3] /* Admin, super admin and User role can access this route */
            }
        >
            <AdminLayout>
                <TicketList />
            </AdminLayout>
        </PrivateRoute>
    );
}

export default MyTicket;
