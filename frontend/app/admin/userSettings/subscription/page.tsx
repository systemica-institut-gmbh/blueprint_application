"use client";

import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";
import Billings from "views/billing/billings";

export default function Subscription() {
  return (
    <PrivateRoute
      allowedRoles={
        [1, 2, 3] /* Admin, super admin and User role can access this route */
      }
    >
      <AdminLayout>
        <Billings />
      </AdminLayout>
    </PrivateRoute>
  );
}
