"use client";

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { AxiosError } from "axios";
import AppBreadcrumbs from "components/breadCrumbs/breadCrumbs";
import { updateUserDetailsService } from "@blueprint/frontend/services/user/userService";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { UserSettingValues } from "@blueprint/shared/interfaces/user/userInterface";
import fileToBase64 from "@blueprint/shared/utils/file/fileToBase64";
import PrivateRoute from "components/privateRoute/privateRoute";
import { AdminLayout } from "components/layout/layout";
import KontakDatenForm from "views/userSettings/kontakDaten";
import { AuthContext } from "context/auth.context";

/**
 * `KontakDaten` component provides a user interface for managing user contact details.
 * It allows users to update their contact information and settings.
 *
 * @component
 * @returns {JSX.Element} The rendered `KontakDaten` component with form functionality.
 */
const KontakDaten = () => {
  const router = useRouter();
  const [zahlungsmethode, setZahlungsmethode] = useState<string>("");

  const { state: AuthState, dispatch: AuthDispatch } = useContext(
    AuthContext
  ) || {
    state: { userData: { email: "" } },
    dispatch: () => {},
  };

  const authStateUserData = AuthState?.userData as UserSettingValues;

  // Handles form submission for updating user settings.
  const onSubmit = async (data: UserSettingValues) => {
    try {
      // Convert logo file to base64 if it's a file object
      let base64MetaPicture: File[] | null | undefined | string =
        authStateUserData?.logo;
      if (typeof data?.logo === "object" && data?.logo !== null) {
        base64MetaPicture = await fileToBase64(data?.logo && data?.logo[0]);
      }

      // Update data with new values
      data.logo = base64MetaPicture;
      data._id = authStateUserData?._id;
      data.zahlungsmethode = zahlungsmethode;
      data.primärfarbe = data.primärfarbe ? `#${data.primärfarbe}` : null;
      delete data?.confirmPassword;
      delete data?.tfaEnabled;
      delete data?.email;

      // Send the updated data to the server
      let response = await updateUserDetailsService(data);

      if (response?.status === 200) {
        let responseData = response?.data?.data;

        // Display success message and update local storage
        toast.custom(<Toast message={response?.data?.message} />);
        localStorage.setItem(
          `${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-user-data`,
          JSON.stringify(responseData)
        );

        // Dispatch action to update authentication state
        AuthDispatch({
          type: "LOGIN",
          payload: {
            isLoggedin: true,
            userData: responseData,
            roleData: responseData?.roleId,
          },
        });
        router.push("/app/user-settings");
      }
    } catch (error) {
      // Handle and display errors
      errorResponseApiHandler(error as AxiosError, router);
    }
  };

  return (
    <PrivateRoute
      allowedRoles={[1, 2, 3] /* Super user, Admin, and User can access */}
    >
      <AdminLayout>
        <AppBreadcrumbs
          breadcrumbs={[
            { href: "/app/user-settings", text: "Kontoeinstellungen" },
            { href: "", text: "Kontakdaten" },
          ]}
        />
        {/* Title for the settings page */}
        <div className="flex justify-between items-center xs:mb-4 sm:mb-7">
          <p
            className={`font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts w-full`}
          >
            Kontakdaten
          </p>
        </div>

        {/* Form for updating user contact details */}
        <HookFormProvider onSubmit={onSubmit}>
          <KontakDatenForm
            zahlungsmethode={zahlungsmethode}
            setZahlungsmethode={setZahlungsmethode}
          />
        </HookFormProvider>
      </AdminLayout>
    </PrivateRoute>
  );
};

export default KontakDaten;
