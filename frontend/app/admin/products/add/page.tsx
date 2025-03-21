"use client";

import PrivateRoute from "components/privateRoute/privateRoute";
import { AdminLayout } from "components/layout/layout";
import AddOrEditProduct from "views/products/addOrEditProduct";

function Add() {
  return (
    <PrivateRoute
      allowedRoles={
        [1, 2] /* Admin, super admin and User role can access this route */
      }
    >
      <AdminLayout>
        <AddOrEditProduct />
      </AdminLayout>
    </PrivateRoute>
  );
}

export default Add;
