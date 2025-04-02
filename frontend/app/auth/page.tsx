"use client";

import { useContext, useEffect, useState } from "react";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { registerService } from "@blueprint/frontend/services/auth/authService";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { OAuthSuccess } from "@blueprint/shared/interfaces/generalInterface";
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm";
import { themeMessages } from "@shared/constants";
import { AuthLayout } from "components/layout/layout";
import { HeaderContext } from "context/header.context";
import { AuthContext } from "context/auth.context";
import RegisterSteps from "views/auth/steps";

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
    setRegistrationData(updatedData);

    if (step < 5) {
      handleNext();
      return;
    }

    try {
      const response = await registerService({
        email: updatedData.email,
        password: updatedData.password,
      });

      if (response.status === 200) {
        setAuthandRedirects(response.data.data);
        return true;
      }
      return false;
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
      return false;
    }
  };

  /** 
   * Handles successful OAuth registration.
   * @param response - OAuth success response.
   * @returns {boolean} - Returns true if OAuth registration succeeds, otherwise false.
   */
  const handleRegisterSuccess = async (response: OAuthSuccess) => {
    try {
      const registerRes = await registerService({
        googleCode: response.credential,
      });

      if (registerRes.status === 200) {
        setAuthandRedirects(registerRes?.data?.data);
        return true;
      }
      return false;
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
      return false;
    }
  };

  /** Moves to the next step in the registration process. */
  const handleNext = () => {
    if (step === 0) setStep(1);
    else if (step === 1) setStep(2);
    else if (step === 2) setStep(passKey ? 3 : 4);
    else if (step === 3) {
      if (!passKey) {
        setErrorFn?.("passKey", {
          type: "required",
          message: themeMessages.PassKeyOrPasswordRequired,
        });
        return;
      }
      setStep((prev) => prev + 1);
    }
    else if (step === 4) {
      if (isCodeDownloaded === 0) {
        setIscodeDownloaded(1);
        return;
      }
      setStep(5)
    };
  };

  /** Moves to the previous step in the registration process. */
  const handlePrev = () => {
    if (step === 3) setStep(passKey ? 2 : 1);
    else if (step === 2 || step === 1) setStep(step - 1);
    else if (step === 4) setStep(3);
  };

  useEffect(() => {
    if (isCodeDownloaded === 2) {
      handleNext();
      return
    }
    // setIscodeDownloaded();
  }, [isCodeDownloaded]);

  // Props to pass to step components
  const stepProps = {
    step,
    setStep,
    passKey,
    setPassKey,
    handleRegisterSuccess,
    registrationData,
    setRegistrationData,
    registerFormHandlers,
    isCodeDownloaded,
    setIscodeDownloaded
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