"use client";

import { useContext, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AxiosError } from "axios";
import AppBreadcrumbs from "components/breadCrumbs/breadCrumbs";
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm";
import { updateUserEmailPassService } from "@blueprint/frontend/services/user/userService";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { UserSettingValues } from "@blueprint/shared/interfaces/user/userInterface";
import PrivateRoute from "components/privateRoute/privateRoute";
import { AdminLayout } from "components/layout/layout";
import ChangeLoginComp from "views/userSettings/changeLogin";
import { AuthContext } from "context/auth.context";

/**
 * `ChangeLogin` component allows users to manage their login credentials.
 * It includes a form for changing login details such as email and password.
 * The component is wrapped in `PrivateRoute` to ensure that only authenticated users can access it.
 *
 * @component
 * @returns {JSX.Element} The rendered `ChangeLogin` component with functionality for updating login credentials.
 */
const ChangeLogin = (): JSX.Element => {
  const router = useRouter();

  // Retrieve authentication state and dispatch function from the context
  const { state: AuthState, dispatch: AuthDispatch } = useContext(
    AuthContext
  ) || {
    state: { userData: { email: "" } },
    dispatch: () => {},
  };

  const authStateUserData = AuthState?.userData as UserSettingValues;

  // Handles the form submission for updating user email and password.
  const onSubmit = async (data: UserSettingValues): Promise<void> => {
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
        localStorage.setItem(
          `${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-user-data`,
          JSON.stringify(setData)
        );

        // Dispatch action to update authentication state
        AuthDispatch({
          type: "LOGIN",
          payload: {
            isLoggedin: true,
            userData: setData,
            roleData: authStateUserData?.roleId || {},
          },
        });

        // Navigate to user settings page
        router.push("/app/user-settings");
      }
    } catch (error) {
      // Handle and display errors
      errorResponseApiHandler(error as AxiosError, router);
    }
  };

  useEffect(() => {
    if (authStateUserData?.registrationMethod === 2) {
      router.back();
    }
  }, [authStateUserData]);

  return (
    <PrivateRoute
      allowedRoles={[1, 2, 3] /* Super user, Admin, and User can access */}
    >
      <AdminLayout>
        <AppBreadcrumbs
          breadcrumbs={[
            { href: "/app/user-settings", text: "Kontoeinstellungen" },
            { href: "", text: "Log-in ändern" },
          ]}
        />

        {/* Title for the settings page */}
        <div className="flex justify-between items-center xs:mb-4 sm:mb-7">
          <p className="font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts w-full">
            Log-in ändern
          </p>
        </div>

        {/* Form for updating login credentials */}
        {authStateUserData?.registrationMethod === 1 && (
          <HookFormProvider onSubmit={onSubmit}>
            <ChangeLoginComp />
          </HookFormProvider>
        )}
      </AdminLayout>
    </PrivateRoute>
  );
};

export default ChangeLogin;
