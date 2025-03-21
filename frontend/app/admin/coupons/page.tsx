"use client";

import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";
import CouponList from "views/coupon/list";

export default function index() {
  return (
    <PrivateRoute
      allowedRoles={
        [1, 2] /* Admin, super admin and User role can access this route */
      }
    >
      <AdminLayout>
        <CouponList />
      </AdminLayout>
    </PrivateRoute>
  );
}
