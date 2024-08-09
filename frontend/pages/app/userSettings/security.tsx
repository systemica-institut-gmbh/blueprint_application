import { useRouter } from "next/router";
import { useContext } from "react";
import { AxiosError } from "axios";
import { AuthContext } from "context/auth.context";
import { UserSettingValues } from "@blueprint/shared/interfaces/userInterface";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import PrivateRoute from "components/privateRoute/privateRoute";
import { AdminLayout } from "components/layout/layout";
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm";
import { updateUserEmailPassService } from "@blueprint/frontend/services/user/userService";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import ChangeLogin from "views/userSettings/security/changeLogin";
import TwoFA from "views/userSettings/security/twoFA";

/**
 * `Security` component allows users to manage their login credentials and security settings.
 * It includes forms for changing login details and configuring two-factor authentication.
 *
 * @component
 * @returns {JSX.Element} The rendered `Security` component with functionality for updating login credentials and security settings.
 */
const Security = () => {
  const router = useRouter();

  const { state: AuthState, dispatch: AuthDispatch } = useContext(AuthContext) || {
    state: { userData: { email: "" } },
    dispatch: () => {},
  };

  const authStateUserData = AuthState?.userData as UserSettingValues;
  console.log("authStateUserData", authStateUserData);

  // Handles the form submission for updating user email and password.
  const onSubmit = async (data: UserSettingValues) => {
    try {
      const payload = {
        _id: authStateUserData?._id || "", // Ensure _id is a string
        email: data?.email || "", // Ensure email is a string
        password: data?.password ? data?.password : null,
        newPassword: data?.newPassword ? data?.newPassword : null,
      };

      // Send the updated data to the server
      let response = await updateUserEmailPassService(payload);

      if (response?.status === 200) {
        let setData = authStateUserData;
        setData.email = data?.email;

        // Display success message and update local storage
        toast.custom(<Toast message={response?.data?.message} />);
        localStorage.setItem(`${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-user-data`, JSON.stringify(setData));

        // Dispatch action to update authentication state
        AuthDispatch({
          type: "LOGIN",
          payload: {
            isLoggedin: true,
            userData: setData,
            roleData: authStateUserData?.roleId || {},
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
    <PrivateRoute allowedRoles={[1, 2, 3] /* Super user, Admin, and User can access */}>
      <AdminLayout>
        <Breadcrumbs
          breadcrumbs={[
            { href: "/app/user-settings", text: "Kontoeinstellungen" },
            { href: "", text: "Login & Sicherheit" },
          ]}
        />
        {/* Title for the settings page */}
        <div className="flex justify-between items-center xs:mb-4 sm:mb-7">
          <p className={`font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts w-full`}>Login & Sicherheit</p>
        </div>

        {/* Form for updating login credentials */}
        <HookFormProvider onSubmit={onSubmit}>
          <ChangeLogin />
        </HookFormProvider>

        {/* Component for configuring two-factor authentication */}
        <TwoFA />
      </AdminLayout>
    </PrivateRoute>
  );
};

export default Security;
