"use client";

import { AdminLayout } from "@blueprint/frontend/components/layout/layout";
import PrivateRoute from "@blueprint/frontend/components/privateRoute/privateRoute";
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
