import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";

function Products() {
  return (
    <PrivateRoute
      allowedRoles={
        [1, 2, 3] /* Admin, super admin and User role can access this route */
      }
    >
      <AdminLayout>
        <></>
      </AdminLayout>
    </PrivateRoute>
  );
}

export default Products;
