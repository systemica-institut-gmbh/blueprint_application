"use client";

import PrivateRoute from "@blueprint/frontend/components/privateRoute/privateRoute";
import { AdminLayout } from "@blueprint/frontend/components/layout/layout";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import TwoFAComp from "views/userSettings/twoFA";

/**
 * `TwoFA` component allows users to configure their two-factor authentication settings.
 * It is a part of the security settings where users can enhance their account security by enabling 2FA.
 *
 * @component
 * @returns {JSX.Element} The rendered `TwoFA` component with functionality for setting up two-factor authentication.
 */
const TwoFA = (): JSX.Element => {
  return (
    <PrivateRoute allowedRoles={[1, 2, 3] /* Super user, Admin, and User can access */}>
      <AdminLayout>
        <Breadcrumbs
          breadcrumbs={[
            { href: "/app/user-settings", text: "Kontoeinstellungen" },
            { href: "", text: "2-Faktor-Authentifizierung" },
          ]}
        />

        {/* Title for the two-factor authentication settings page */}
        <div className="flex justify-between items-center xs:mb-4 sm:mb-7">
          <p className="font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts w-full">2-Faktor-Authentifizierung</p>
        </div>

        {/* Component for configuring two-factor authentication */}
        <TwoFAComp />
      </AdminLayout>
    </PrivateRoute>
  );
};

export default TwoFA;
