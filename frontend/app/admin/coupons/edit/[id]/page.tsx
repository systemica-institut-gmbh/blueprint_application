import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";
import AddOrEditCoupons from "views/coupon/addOrEditCoupons";

function Edit({ params }: { params: { id: string } }) {
  return (
    <PrivateRoute
      allowedRoles={
        [1, 2] /* Admin, super admin and User role can access this route */
      }
    >
      <AdminLayout>
        <AddOrEditCoupons id={params.id} />
      </AdminLayout>
    </PrivateRoute>
  );
}

export default Edit;
