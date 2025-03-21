"use client";

import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";
import Plans from "views/plans/plans";

export default function PlanPage() {
  return (
    <PrivateRoute
      allowedRoles={
        [1, 2, 3] /* Admin, super admin and User role can access this route */
      }
    >
      <AdminLayout>
        <Plans />
      </AdminLayout>
    </PrivateRoute>
  );
}
