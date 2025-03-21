"use client";

import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";
import Invoice from "views/invoice/signleInvoice";

export default function InvoicePage() {
  return (
    <PrivateRoute
      allowedRoles={
        [1, 2, 3] /* Admin, super admin and User role can access this route */
      }
    >
      <AdminLayout>
        <Invoice />
      </AdminLayout>
    </PrivateRoute>
  );
}
