import React from "react";
import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";
import CmsList from "./cmsList";

const Cms: React.FC = () => {
  return (
    <PrivateRoute allowedRoles={[1, 2]}>
      <AdminLayout>
        <CmsList />
      </AdminLayout>
    </PrivateRoute>
  );
};

export default Cms;
