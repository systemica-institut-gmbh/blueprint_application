import Register from "@blueprint/frontend/components/register/register";
import { AxiosError } from "axios";
import { HeaderContext } from "context/header.context";
import { useRouter } from "next/router";
import { useContext } from "react";
import { registerService } from "@blueprint/frontend/services/auth/authService";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";

/**
 * FlyoutRegister component handles user registration and integrates with the Register component.
 *
 * @component
 * @param {Object} props - Component properties.
 * @param {Function} props.setAuthandRedirects - Callback function to handle authentication and redirect.
 * @returns {JSX.Element} The rendered register flyout component.
 */
const FlyoutRegister: React.FC<{
  setAuthandRedirects: (responseData: any) => void;
}> = ({ setAuthandRedirects }) => {
  const router = useRouter();

  // Context for managing header state and dispatching actions
  const { dispatch: HeaderDispatch } = useContext(HeaderContext) || {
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

  return (
    <Register
      onSubmit={handleRegister}
      termsCondition={true}
      privacyPolicy={true}
      loginOption={{
        text: "Sie haben bereits ein Konto bei uns? Jetzt anmelden.",
        onLogin: () => {
          HeaderDispatch({ type: "HEADER", payload: { selectedMenu: 2 } });
        },
      }}
    />
  );
};

export default FlyoutRegister;
