import Register from "@blueprint/frontend/components/register/register";
import { AxiosError } from "axios";
import { HeaderContext } from "context/header.context";
import { useRouter } from "next/router";
import { useContext } from "react";
import { registerService } from "@blueprint/frontend/services/auth/authService";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { AuthLayout } from "components/layout/layout";
import { AuthContext } from "context/auth.context";
<<<<<<< HEAD
=======
import { OAuthSuccess } from "@shared/interfaces/generalInterface";
>>>>>>> main

/**
 * RegisterPage component handles user registration and integrates with the Register component.
 *
 * @component
 * @param {Object} props - Component properties.
 * @returns {JSX.Element} The rendered register flyout component.
 */
const RegisterPage = () => {
  const router = useRouter();

  const { dispatch: HeaderDispatch } = useContext(HeaderContext) || {
    dispatch: () => {},
  };

  const { dispatch: AuthDispatch } = useContext(AuthContext) || {
    dispatch: () => {},
  };

  /**
   * Handles user registration by sending a request to the server.
   *
   * @param {Object} data - Registration data containing email and password.
   * @param {string} data.email - The user's email.
   * @param {string | number} data.password - The user's password.
   * @returns {Promise<boolean | undefined>} - Returns true if registration is successful, otherwise false.
   */
  const handleRegister = async (data: { [key: string]: string | number }): Promise<boolean | undefined> => {
    try {
      const response = await registerService({
        email: data.email,
        password: data.password,
      });

      if (response.status === 200) {
        let responseData = response?.data?.data;
        setAuthandRedirects(responseData);
        return true;
      } else {
        return false;
      }
    } catch (error: unknown) {
      errorResponseApiHandler(error as AxiosError, router);
      return false;
    }
  };

  const setAuthandRedirects = (responseData: any) => {
    localStorage.setItem(`${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-token`, responseData?.token);
    localStorage.setItem(`${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-user-data`, JSON.stringify(responseData));

    AuthDispatch({
      type: "LOGIN",
      payload: {
        isLoggedin: true,
        userData: responseData,
        roleData: responseData?.roleId,
      },
    });

    HeaderDispatch({
      type: "INITIAL_STATE",
    });

    // Redirect based on user role and information
    return router.push("/app/dashboard");
  };

<<<<<<< HEAD
=======
  const handleRegisterSuccess = async (response: OAuthSuccess) => {
    try {
      const registerRes = await registerService({
        googleCode: response.credential,
      });
      if (registerRes.status === 200) {
        let responseData = registerRes?.data?.data;
        setAuthandRedirects(responseData);
        return true;
      } else {
        return false;
      }
    } catch (error: unknown) {
      errorResponseApiHandler(error as AxiosError, router);
      return false;
    }
  };

  const handleRegisterFailure = () => {
    console.error("Login failed");
  };

>>>>>>> main
  return (
    <AuthLayout>
      <div className="flex items-center justify-center transition-opacity duration-500 opacity-1 animate-fade-in">
        <div className="w-full sm:w-[365px] px-[15px] sm:px-0">
          <Register
            onSubmit={handleRegister}
            termsCondition={true}
            privacyPolicy={true}
            loginOption={{
              text: "Sie haben bereits ein Konto bei uns? Jetzt anmelden.",
              onLogin: () => {
                router.push("/login");
              },
            }}
<<<<<<< HEAD
=======
            registerWithGoogle={{
              onRegisterSuccess: handleRegisterSuccess,
              onRegisterFailure: handleRegisterFailure,
            }}
>>>>>>> main
          />
        </div>
      </div>
    </AuthLayout>
  );
};

export default RegisterPage;
