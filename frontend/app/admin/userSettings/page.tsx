"use client";

import { useContext } from "react";
import { useRouter } from "next/navigation";
import PrivateRoute from "@blueprint/frontend/components/privateRoute/privateRoute";
import { AdminLayout } from "@blueprint/frontend/components/layout/layout";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import { themeInputSizes } from "constants/inputSizes";
import { AuthContext } from "context/auth.context";
import LinkBoxComp from "@blueprint/frontend/components/linkBox/linkBox";

/**
 * `UserSettings` component provides a user interface for managing user settings.
 * It displays options for managing contact data and security settings,
 * and is protected by authentication and authorization.
 *
 * @component
 * @returns {JSX.Element} The rendered `UserSettings` component with navigation and settings options.
 */
const UserSettings = () => {
  const router = useRouter();

  const { state: AuthState } = useContext(AuthContext) || { state: { userData: null } };

  const settings = [
    {
      link: "/app/user-settings/kontakdaten",
      file: "/kontakdaten.svg",
      title: "Kontakdaten",
      bodyTxt: "Sind Ihre persönlichen Daten noch aktuell?",
      registrationMethod: [1, 2, 3],
    },
    {
      link: "/app/user-settings/change-login",
      file: "/lock.svg",
      title: "Log-in ändern",
      bodyTxt: "Möchten Sie Ihre E-Mail-Adresse und Ihr Passwort beim Anmelden ändern?",
      registrationMethod: [1],
    },
    {
      link: "/app/user-settings/2fa",
      file: "/key.svg",
      title: "2-Faktor-Authentifizierung",
      bodyTxt: "Möchten Sie Ihre 2FA beim Anmelden ändern?",
      registrationMethod: [1, 2, 3],
    },
  ];

  const handleClick = (link: string) => {
    router.push(link);
  };

  return (
    <PrivateRoute allowedRoles={[1, 2, 3] /* Super user, Admin, and User can access */}>
      <AdminLayout>
        <Breadcrumbs breadcrumbs={[{ href: "", text: "Kontoeinstellungen" }]} />
        {/* Title for the settings page */}
        <div className="flex justify-between items-center xs:mb-4 sm:mb-7">
          <p className={`font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts w-full`}>Kontoeinstellungen</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {settings.map(
            (item, index) =>
              item.registrationMethod.includes(AuthState?.userData?.registrationMethod) && (
                <div
                  key={index}
                  className={`min-h-[197px] h-auto border-[1px] bg-white border-AddMoreBtnBorder hover:border-color707070 p-4 relative cursor-pointer  ${themeInputSizes.InputStyle === 2 ? "rounded-md" : ""
                    }`}
                  onClick={() => handleClick(item.link)}>
                  <LinkBoxComp data={{ file: item.file, title: item.title, bodyTxt: item.bodyTxt }} />
                </div>
              )
          )}
        </div>
      </AdminLayout>
    </PrivateRoute>
  );
};

export default UserSettings;
