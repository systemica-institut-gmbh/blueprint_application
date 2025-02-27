"use client";

import React from "react";
import { AdminLayout } from "@blueprint/frontend/components/layout/layout";
import PrivateRoute from "@blueprint/frontend/components/privateRoute/privateRoute";
import CmsList from "../../../views/cms/list";

/**
 * Cms component for rendering the CMS list view.
 *
 * @returns {JSX.Element} The rendered Cms component with a protected route.
 */
const Cms: React.FC = () => {
  return (
    <PrivateRoute allowedRoles={[1, 2] /* Superadmin and admin can access */}>
      <AdminLayout>
        {/* Render the CMS list view component */}
        <CmsList />
      </AdminLayout>
    </PrivateRoute>
  );
};

export default Cms;
