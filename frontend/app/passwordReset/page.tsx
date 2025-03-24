"use client";

import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import ForgotPassword from "@blueprint/frontend/components/forgotPassword/forgotPassword";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { forgotPasswordService } from "@blueprint/frontend/services/auth/authService";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { AuthLayout } from "components/layout/layout";

/**
 * PasswordReset component for handling the forgot password functionality.
 *
 * This component displays the forgot password form and handles the submission by
 * sending a request to the server to process the password reset.
 *
 * @component
 * @returns {JSX.Element} The ForgotPassword component with handling logic.
 */
const PasswordReset: React.FC = () => {
  // Get router instance from Next.js for navigation
  const router = useRouter();

  /**
   * Handles the forgot password submission by sending a request to the server.
   *
   * @param {Object} data - The form data including email.
   * @param {string} data.email - The email address for the password reset request.
   * @returns {Promise<boolean | undefined>} A promise that resolves to true if the request is successful, or false if an error occurs.
   */
  const handlePasswordReset = async (data: { [key: string]: string | number }): Promise<boolean | undefined> => {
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
    <AuthLayout>
      <div className="flex items-center justify-center  transition-opacity duration-500 opacity-1 animate-fade-in">
        <div className="w-full sm:w-[365px] px-[15px] sm:px-0">
          <ForgotPassword
            onSubmit={handlePasswordReset} // Function to handle form submission
            loginOption={{
              text: "Sie haben bereits ein Konto bei uns? Jetzt anmelden.", // Text for login option
              onLogin: () => {
                router.push("/login");
              },
            }}
          />
        </div>
      </div>
    </AuthLayout>
  );
};

export default PasswordReset;
