"use client";

import { useContext, useEffect, useState } from "react";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { emailSigninService, registerService } from "@blueprint/frontend/services/auth/authService";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { OAuthSuccess } from "@blueprint/shared/interfaces/generalInterface";
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm";
import { themeMessages } from "@shared/constants";
import { AuthLayout } from "components/layout/layout";
import { HeaderContext } from "context/header.context";
import { AuthContext } from "context/auth.context";
import RegisterSteps from "views/auth/steps";
import { RegistrationResponseJSON } from "@simplewebauthn/browser";
import { RegistrationData } from "@blueprint/shared/interfaces/authInterface";

/**
 * RegisterPage component handles the user registration process.
 * It manages registration steps and integrates with authentication services.
 * 
 * @returns {JSX.Element} The rendered registration page.
 */
const RegisterPage = () => {
  const router = useRouter();

  // State Management
  const [step, setStep] = useState(0);
  const [passKey, setPassKey] = useState(false);
  const [registrationData, setRegistrationData] = useState<{ [key: string]: string | number }>({});
  const [isCodeDownloaded, setIscodeDownloaded] = useState(0);
  const [setErrorFn, setSetErrorFn] = useState<((name: string, error: { type: string; message: string }) => void) | null>(null);
  const [isSignup, setIsSignup] = useState(true)
  const [isPasswordPassKey, setIsPasswordPassKey] = useState<"password" | "passkey">("password")
  const [passkeyResponse, setPasskeyResponse] = useState<RegistrationResponseJSON | undefined>(undefined);

  // Contexts
  const { dispatch: HeaderDispatch } = useContext(HeaderContext) || { dispatch: () => { } };
  const { dispatch: AuthDispatch } = useContext(AuthContext) || { dispatch: () => { } };

  /** 
   * Callback function to register error handling functions.
   * @param setError - Function to handle form errors.
   */
  const registerFormHandlers = (setError: (name: string, error: { type: string; message: string }) => void) => {
    setSetErrorFn(() => setError);
  };

  /** 
   * Handles authentication state updates and redirects.
   * @param responseData - The user data received from the backend.
   */
  const setAuthandRedirects = (responseData: { [key: string]: any }) => {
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

    HeaderDispatch({ type: "INITIAL_STATE" });
    return router.push("/app/dashboard");
  };

  /** 
   * Handles the user registration process.
   * @param data - User-provided registration details.
   * @returns {boolean} - Returns true if registration succeeds, otherwise false.
   */
  const handleRegister = async (data: { [key: string]: string | number }) => {
    const updatedData = { ...registrationData, ...data };
    console.log('updatedData', updatedData);
    setRegistrationData(updatedData);

    switch (step) {
      case 0: {
        if (updatedData.email !== registrationData.email) {
          try {
            await emailSigninService({
              email: updatedData.email.toString(),
            });
            return false;
          } catch (error) {
            const errorResponse = error as AxiosError<{ nextScreen?: string }>;
            const status = errorResponse.response?.status;
            const nextScreen = errorResponse.response?.data?.nextScreen;

            if (status === 400 && nextScreen === "/auth/signup/") {
              setIsSignup(true);
              handleNext();
              return;
            }

            errorResponseApiHandler(errorResponse, router);
            return false;
          }
        }

        handleNext();
        return;
      }

      case 1:
        // Validate OTP
        // You can insert OTP validation API call here before proceeding
        handleNext();
        return;

      case 2:
        handleNext();
        return;

      case 3:
      case 4: {
        if (!passKey && step === 4) {
          setErrorFn?.("passKey", {
            type: "required",
            message: themeMessages.PassKeyOrPasswordRequired,
          });
          return;
        }

        setIsPasswordPassKey(step === 4 && passKey ? "passkey" : "password");
        handleNext();
        return;
      }

      case 5: {
        if (isCodeDownloaded === 0) {
          setIscodeDownloaded(1);
          return;
        }

        handleNext();
        return;
      }

      case 6: {
        try {
          const payload: RegistrationData = {
            email: updatedData.email as string,
            firstName: updatedData.firstName as string,
            lastName: updatedData.lastName as string,
            dob: new Date(updatedData.dob)
          };

          if (updatedData.title) {
            payload.title = updatedData.title as string;
          }

          if (updatedData.password) {
            payload.password = updatedData.password as string;
          }

          if (passkeyResponse) {
            payload.passkeyResponse = passkeyResponse;
          }

          const response = await registerService(payload);

          if (response.status === 200) {
            setAuthandRedirects(response.data.data);
            return true;
          }
          return false;
        } catch (error) {
          errorResponseApiHandler(error as AxiosError, router);
          return false;
        }
      }

      default: {
        return;
      }
    }
  };

  /** 
   * Handles successful OAuth registration.
   * @param response - OAuth success response.
   * @returns {boolean} - Returns true if OAuth registration succeeds, otherwise false.
   */
  const handleRegisterSuccess = async (response: OAuthSuccess) => {
    try {
      /*  const registerRes = await registerService({
         googleCode: response.credential,
       });
 
       if (registerRes.status === 200) {
         setAuthandRedirects(registerRes?.data?.data);
         return true;
       } */
      return false;
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
      return false;
    }
  };

  /** Moves to the next step in the registration process. */
  const handleNext = () => {
    setStep((prevStep) => (prevStep === 3 || prevStep === 4 ? 5 : prevStep + 1));
  };

  useEffect(() => {
    if (isCodeDownloaded === 2) {
      handleNext();
      return
    }
  }, [isCodeDownloaded]);

  // Props to pass to step components
  const stepProps = {
    step, setStep, passKey, setPassKey, handleRegisterSuccess, registrationData, setRegistrationData, registerFormHandlers, isCodeDownloaded, setIscodeDownloaded, isSignup, setPasskeyResponse
  };

  return (
    <AuthLayout>
      <div className="flex items-center justify-center transition-opacity duration-500 opacity-1 animate-fade-in">
        <div className="w-full sm:w-[348px] px-[15px] sm:px-0">
          <HookFormProvider onSubmit={handleRegister} defaultValues={registrationData} mode="onChange">
            <RegisterSteps {...stepProps} />
          </HookFormProvider>
        </div>
      </div>
    </AuthLayout>
  );
};

export default RegisterPage;