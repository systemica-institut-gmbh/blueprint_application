"use client";

import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";
import RefundList from "views/refunds/refundList";

function Refunds() {
  return (
    <PrivateRoute
      allowedRoles={
        [1, 2, 3] /* Admin, super admin and User role can access this route */
      }
    >
      <AdminLayout>
        <RefundList />
      </AdminLayout>
    </PrivateRoute>
  );
}

export default Refunds;
