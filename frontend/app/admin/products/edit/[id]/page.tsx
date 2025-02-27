"use client";

import { AdminLayout } from "@blueprint/frontend/components/layout/layout";
import PrivateRoute from "@blueprint/frontend/components/privateRoute/privateRoute";
import AddOrEditProduct from "views/product/AddOrEditProduct";

function Edit() {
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

export default Edit;
