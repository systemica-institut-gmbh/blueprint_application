import ForgotPassword from "@blueprint/frontend/components/forgotPassword/forgotPassword";
import Toast from "@blueprint/frontend/components/toast/toast";
import { AxiosError } from "axios";
import { HeaderContext } from "context/header.context";
import { useRouter } from "next/router";
import { useContext } from "react";
import toast from "react-hot-toast";
import { forgotPasswordService } from "@blueprint/frontend/services/auth/authService";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";

/**
 * FlyoutForgotPassword component for handling the forgot password functionality.
 *
 * This component displays the forgot password form and handles the submission by
 * sending a request to the server to process the password reset.
 *
 * @component
 * @returns {JSX.Element} The ForgotPassword component with handling logic.
 */
const FlyoutForgotPassword: React.FC = () => {
  // Get router instance from Next.js for navigation
  const router = useRouter();

  // Context for managing header state and dispatching actions
  const { dispatch: HeaderDispatch } = useContext(HeaderContext) || {
    dispatch: () => {},
  };

  /**
   * Handles the forgot password submission by sending a request to the server.
   *
   * @param {Object} data - The form data including email.
   * @param {string} data.email - The email address for the password reset request.
   * @returns {Promise<boolean | undefined>} A promise that resolves to true if the request is successful, or false if an error occurs.
   */
  const handleForgotPassword = async (data: { [key: string]: string | number }): Promise<boolean | undefined> => {
    try {
      // Send a POST request to the server for password reset
      const response = await forgotPasswordService({
        email: data.email || "",
      });

      // Check if the response status is OK
      if (response.status === 200) {
        const responseData = response?.data;
        // Display a toast message with the server's response message
        toast.custom(<Toast message={responseData?.message} />);
      }

      return true;
    } catch (error: unknown) {
      // Handle errors by using the errorResponseApiHandler
      errorResponseApiHandler(error as AxiosError, router);
      return false;
    }
  };

  return (
    <ForgotPassword
      onSubmit={handleForgotPassword} // Function to handle form submission
      loginOption={{
        text: "Sie haben bereits ein Konto bei uns? Jetzt anmelden.", // Text for login option
        onLogin: () => {
          // Dispatch an action to update the header state
          HeaderDispatch({ type: "HEADER", payload: { selectedMenu: 2 } });
        },
      }}
    />
  );
};

export default FlyoutForgotPassword;
