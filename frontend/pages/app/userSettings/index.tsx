import { useRouter } from "next/router";
import { useContext, useState } from "react";
import { AxiosError } from "axios";
import { AuthContext } from "context/auth.context";
import { UserSettingValues } from "@blueprint/shared/interfaces/userInterface";
import fileToBase64 from "@shared/utils/fileToBase64";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import PrivateRoute from "components/privateRoute/privateRoute";
import { AdminLayout } from "components/layout/layout";
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import UserSettingsForm from "views/userSettings";
import { updateUserDetailsService } from "@blueprint/frontend/services/user/userService";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";

/**
 * UserSettings component for managing user settings.
 *
 * @returns {JSX.Element} The rendered UserSettings component with form functionality.
 */
const UserSettings = () => {
  const router = useRouter();
  const [zahlungsmethode, setZahlungsmethode] = useState<string>("");

  const { state: AuthState, dispatch: AuthDispatch } = useContext(AuthContext) || {
    state: { userData: { email: "" } },
    dispatch: () => {},
  };

  const authStateUserData = AuthState?.userData as UserSettingValues;

  /**
   * Handles the form submission for user settings.
   *
   * @param {UserSettingValues} data - The form data to be submitted.
   * @returns {Promise<void>} Resolves when the data is successfully updated.
   */
  const onSubmit = async (data: UserSettingValues) => {
    try {
      // Convert logo file to base64 if it's a file object
      let base64MetaPicture: File[] | null | undefined | string = authStateUserData?.logo;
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

      // Send the updated data to the server
      let response = await updateUserDetailsService(data);

      if (response?.status === 200) {
        let responseData = response?.data?.data;

        // Display success message and update local storage
        toast.custom(<Toast message={response?.data?.message} />);
        localStorage.setItem(`${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-user-data`, JSON.stringify(responseData));

        // Dispatch action to update authentication state
        AuthDispatch({
          type: "LOGIN",
          payload: {
            isLoggedin: true,
            userData: responseData,
            roleData: responseData?.roleId,
          },
        });
      }
    } catch (error) {
      // Handle and display errors
      errorResponseApiHandler(error as AxiosError, router);
    }
  };

  return (
    <PrivateRoute allowedRoles={[1, 2, 3] /* Super user, Admin, and User can access */}>
      <AdminLayout>
        <Breadcrumbs breadcrumbs={["Kontoeinstellungen"]} />
        {/* Title for the settings page */}
        <div className="flex justify-between items-center xs:mb-4 sm:mb-7">
          <p className={`font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts w-full`}>Kontoeinstellungen</p>
        </div>

        {/* Form for user settings */}
        <HookFormProvider onSubmit={onSubmit}>
          <UserSettingsForm zahlungsmethode={zahlungsmethode} setZahlungsmethode={setZahlungsmethode} />
        </HookFormProvider>
      </AdminLayout>
    </PrivateRoute>
  );
};

export default UserSettings;
