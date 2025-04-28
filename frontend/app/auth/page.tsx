"use client";

import { useContext, useEffect, useState } from "react";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import {
  emailSigninService,
  registerService,
} from "@blueprint/frontend/services/auth/authService";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { OAuthSuccess } from "@blueprint/shared/interfaces/generalInterface";
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm";
import { themeMessages } from "@shared/constants";
import { AuthLayout } from "components/layout/layout";
import { HeaderContext } from "context/header.context";
import { AuthContext } from "context/auth.context";
import RegisterSteps from "views/auth/signup";
import { RegistrationResponseJSON } from "@simplewebauthn/browser";
import { RegistrationData } from "@blueprint/shared/interfaces/auth/authInterface";
import LoginSteps from "views/auth/signin";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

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
  const [registrationData, setRegistrationData] = useState<{
    [key: string]: string | number;
  }>({});
  const [loginData, setLoginData] = useState<{
    [key: string]: string | number;
  }>({});
  const [isCodeDownloaded, setIscodeDownloaded] = useState(0);
  const [setErrorFn, setSetErrorFn] = useState<
    ((name: string, error: { type: string; message: string }) => void) | null
  >(null);
  const [isSignup, setIsSignup] = useState(false);
  const [isPasswordPassKey, setIsPasswordPassKey] = useState<
    "password" | "passkey"
  >("password");
  const [passkeyResponse, setPasskeyResponse] = useState<
    RegistrationResponseJSON | undefined
  >(undefined);

  // Contexts
  const { dispatch: HeaderDispatch } = useContext(HeaderContext) || {
    dispatch: () => {},
  };
  const { dispatch: AuthDispatch } = useContext(AuthContext) || {
    dispatch: () => {},
  };

  /**
   * Callback function to register error handling functions.
   * @param setError - Function to handle form errors.
   */
  const registerFormHandlers = (
    setError: (name: string, error: { type: string; message: string }) => void
  ) => {
    setSetErrorFn(() => setError);
  };

  /**
   * Handles authentication state updates and redirects.
   * @param responseData - The user data received from the backend.
   */
  const setAuthandRedirects = (responseData: { [key: string]: any }) => {
    localStorage.setItem(
      `${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-token`,
      responseData?.token
    );
    localStorage.setItem(
      `${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-user-data`,
      JSON.stringify(responseData)
    );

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

  const handleStepZero = async (
    email: string,
    setIsSignup: (value: boolean) => void,
    handleNext: () => void,
    errorHandler: (error: AxiosError, router: AppRouterInstance) => void,
    router: AppRouterInstance
  ): Promise<boolean | void> => {
    try {
      const response = await emailSigninService({ email });
      if (response?.status === 200) {
        setIsSignup(false);
        const availableMethods = response?.data?.availableMethods;
        console.log("availableMethods", availableMethods);
        if (availableMethods[0] === "email-pass") {
          console.log("true", true);
          handleNext();
          return;
        }
      }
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

      errorHandler(errorResponse, router);
      return false;
    }
  };

  /**
   * Handles the user registration process.
   * @param data - User-provided registration details.
   * @returns {boolean} - Returns true if registration succeeds, otherwise false.
   */
  const handleRegister = async (data: { [key: string]: string | number }) => {
    const updatedData = { ...registrationData, ...data };
    console.log("updatedData", updatedData);
    setRegistrationData(updatedData);

    switch (step) {
      case 0: {
        if (updatedData.email !== registrationData.email) {
          await handleStepZero(
            updatedData.email.toString(),
            setIsSignup,
            handleNext,
            errorResponseApiHandler,
            router
          );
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
            dob: new Date(updatedData.dob),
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

  const handleLogin = async (data: { [key: string]: string | number }) => {
    const updatedData = { ...loginData, ...data };
    console.log("updatedData", updatedData);
    setLoginData(updatedData);
    switch (step) {
      case 0: {
        if (updatedData.email !== registrationData.email) {
          await handleStepZero(
            updatedData.email.toString(),
            setIsSignup,
            handleNext,
            errorResponseApiHandler,
            router
          );
        }

        handleNext();
        return;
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
    if (isSignup) {
      setStep((prevStep) =>
        prevStep === 3 || prevStep === 4 ? 5 : prevStep + 1
      );
    } else {
      setStep((prevStep) => prevStep + 1);
    }
  };

  useEffect(() => {
    if (isCodeDownloaded === 2) {
      handleNext();
      return;
    }
  }, [isCodeDownloaded]);

  // Props to pass to step components
  const registerStepProps = {
    step,
    setStep,
    passKey,
    setPassKey,
    handleRegisterSuccess,
    registrationData,
    setRegistrationData,
    registerFormHandlers,
    isCodeDownloaded,
    setIscodeDownloaded,
    setPasskeyResponse,
  };

  const loginStepProps = {
    step,
    setStep,
    passKey,
    setPassKey,
    handleRegisterSuccess,
    registrationData,
    setRegistrationData,
    registerFormHandlers,
    isCodeDownloaded,
    setIscodeDownloaded,
    setPasskeyResponse,
  };

  return (
    <AuthLayout>
      <div className="flex items-center justify-center transition-opacity duration-500 opacity-1 animate-fade-in">
        <div className="w-full sm:w-[348px] px-[15px] sm:px-0">
          {isSignup && (
            <HookFormProvider
              onSubmit={handleRegister}
              defaultValues={registrationData}
              mode="onChange"
            >
              <RegisterSteps {...registerStepProps} />
            </HookFormProvider>
          )}
          {!isSignup && (
            <HookFormProvider
              onSubmit={handleLogin}
              defaultValues={loginData}
              mode="onChange"
            >
              <LoginSteps {...loginStepProps} />
            </HookFormProvider>
          )}
        </div>
      </div>
    </AuthLayout>
  );
};

export default RegisterPage;
