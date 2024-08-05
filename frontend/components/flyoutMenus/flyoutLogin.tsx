import Login from "@blueprint/frontend/components/login/login";
import { AxiosError } from "axios";
import { HeaderContext } from "context/header.context";
import { useRouter } from "next/router";
import { useContext } from "react";
import { loginService } from "@blueprint/frontend/services/auth/authService";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { AuthContext } from "context/auth.context";

/**
 * FlyoutLogin component handles user login functionality.
 * It interacts with an API to authenticate users and manage redirections.
 *
 * @component
 * @param {Object} props - The component properties.
 * @param {Function} props.setAuthandRedirects - Function to handle authentication and redirection after login.
 * @returns {JSX.Element} - The JSX representation of the FlyoutLogin component.
 */
const FlyoutLogin: React.FC<{
  setAuthandRedirects: (responseData: any) => void;
}> = ({ setAuthandRedirects }) => {
  const router = useRouter();
  // Context for managing header state and dispatching actions
  const { dispatch: HeaderDispatch } = useContext(HeaderContext) || {
    dispatch: () => {},
  };

  const { dispatch: AuthDispatch } = useContext(AuthContext) || {
    dispatch: () => {},
  };

  /**
   * Handles login form submission.
   * Sends login request to the server and processes the response.
   *
   * @param {Object} data - Form data containing email and password.
   * @param {string} data.email - User's email address.
   * @param {string | number} data.password - User's password.
   * @returns {Promise<boolean | undefined>} - Promise resolving to a boolean indicating success or failure.
   */
  const handleLogin = async (data: { [key: string]: string | number }): Promise<boolean | undefined> => {
    try {
      const response = await loginService({
        email: data.email,
        password: data.password,
      });

      if (response.status === 200) {
        let responseData = response?.data?.data;
        if (!responseData.tfaEnabled) {
          // Handle authentication and redirect if two-factor authentication is not enabled
          setAuthandRedirects(responseData);
        } else {
          AuthDispatch({
            type: "LOGIN",
            payload: {
              isLoggedin: true,
              userData: responseData,
              roleData: responseData?.roleId,
            },
          });
          // Update header context for two-factor authentication
          HeaderDispatch({
            type: "HEADER",
            payload: { selectedMenu: 5 },
          });
        }
        return true;
      } else {
        // Return false if response status is not 200
        return false;
      }
    } catch (error: unknown) {
      // Handle API error and redirect
      errorResponseApiHandler(error as AxiosError, router);
      return false;
    }
  };

  return (
    <Login
      onSubmit={handleLogin}
      passwordResetOption={{
        text: "Sie haben Ihr Passwort vergessen?", // Text for password reset option
        onPasswordReset: () => {
          // Update header context for password reset
          HeaderDispatch({ type: "HEADER", payload: { selectedMenu: 4 } });
        },
      }}
      registerOption={{
        text: "Sie haben noch kein Konto bei uns? Jetzt registrieren.", // Text for registration option
        onRegister: () => {
          // Update header context for registration
          HeaderDispatch({ type: "HEADER", payload: { selectedMenu: 3 } });
        },
      }}
    />
  );
};

export default FlyoutLogin;
