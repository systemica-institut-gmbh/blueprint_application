"use client";

import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";
import InvoiceList from "views/invoice/invoices";

export default function InvoicePage() {
  return (
    <PrivateRoute
      allowedRoles={
        [1, 2, 3] /* Admin, super admin and User role can access this route */
      }
    >
      <AdminLayout>
        <InvoiceList />
      </AdminLayout>
    </PrivateRoute>
  );
}
