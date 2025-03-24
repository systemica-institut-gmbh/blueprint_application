"use client";

import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";
import RefundCreate from "views/refunds/refundCreate";

function RefundsCreate() {
  return (
    <PrivateRoute
      allowedRoles={
        [1, 2, 3] /* Admin, super admin and User role can access this route */
      }
    >
      <AdminLayout>
        <RefundCreate />
      </AdminLayout>
    </PrivateRoute>
  );
}

export default RefundsCreate;
