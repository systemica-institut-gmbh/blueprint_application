"use client";

import { Dispatch, SetStateAction, useContext, useEffect, useState } from "react";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { generateAuthOptionService, registerService } from "@blueprint/frontend/services/auth/authService";
import PersonalInfoStep from "@blueprint/frontend/components/register/personalInfoStep";
import PasswordStep from "@blueprint/frontend/components/register/passwordStep";
import PassKeyStep from "@blueprint/frontend/components/register/passkeyStep";
import RecoveryPhraseStep from "@blueprint/frontend/components/register/recoveryPhraseStep";
import TermsAndPrivacyStep from "@blueprint/frontend/components/register/termsAndPrivacyStep";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { OAuthSuccess } from "@blueprint/shared/interfaces/generalInterface";
import { AuthLayout } from "components/layout/layout";
import { HeaderContext } from "context/header.context";
import { AuthContext } from "context/auth.context";
import { HookFormProvider, useFormContext } from "@blueprint/frontend/components/hookForm/hookForm";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import GoogleButton from "@blueprint/frontend/components/googleButton/googleButton";
import { themeMessages } from "@shared/constants";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";

interface RegisterStepsProps {
  step: number;
  setStep: Dispatch<SetStateAction<number>>;
  passKey: boolean;
  handlePrev: () => void;
  setPassKey: Dispatch<SetStateAction<boolean>>;
  handleRegisterSuccess: (response: OAuthSuccess) => Promise<boolean | undefined>;
  registrationData: { [key: string]: string | number };
  setRegistrationData: Dispatch<SetStateAction<{ [key: string]: string | number }>>;
  registerFormHandlers: (setError: (name: string, error: { type: string; message: string }) => void) => void;
}

/**
 * RegisterPage component handles the user registration process.
 * It manages registration steps and integrates with authentication services.
 * 
 * @returns {JSX.Element} The rendered registration page.
 */
const RegisterPage = () => {
  const router = useRouter();

  const [step, setStep] = useState(0);
  const [passKey, setPassKey] = useState(false);
  const [registrationData, setRegistrationData] = useState<{ [key: string]: string | number }>({});
  const [setErrorFn, setSetErrorFn] = useState<((name: string, error: { type: string; message: string }) => void) | null>(null);

  const { dispatch: HeaderDispatch } = useContext(HeaderContext) || { dispatch: () => { } };
  const { dispatch: AuthDispatch } = useContext(AuthContext) || { dispatch: () => { } };

  /**
   * Callback function to register error handling functions.
   * 
   * @param {Function} setError - Function to set form errors.
   */
  const registerFormHandlers = (setError: (name: string, error: { type: string; message: string }) => void) => {
    setSetErrorFn(() => setError);
  };

  /**
   * Handles the user registration process.
   * 
   * @param {Object} data - Registration form data.
   * @returns {Promise<boolean>} - Registration success status.
   */
  const handleRegister = async (data: { [key: string]: string | number }) => {
    // Ensure form data is updated
    const updatedData = { ...registrationData, ...data };
    setRegistrationData(updatedData);

    if (step < 4) {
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
      } else {
        return false;
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
      return false;
    }
  };

  /**
   * Handles authentication state updates and redirects.
   * 
   * @param {Object} responseData - Response data from authentication.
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

    HeaderDispatch({
      type: "INITIAL_STATE",
    });

    return router.push("/app/dashboard");
  };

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

  /**
     * Moves to the next step in the registration process.
     */
  const handleNext = () => {
    if (step === 0) setStep(1);
    else if (step === 1) setStep(passKey ? 2 : 3);
    else if (step === 2) {
      if (!passKey) {
        setErrorFn?.("passKey", {
          type: "required",
          message: themeMessages.PassKeyOrPasswordRequired,
        });
        return;
      }
      setStep((prev) => prev + 1);
    }
    else if (step === 3) setStep(4);
  };

  /**
   * Moves to the previous step in the registration process.
   */
  const handlePrev = () => {
    if (step === 3) setStep(passKey ? 2 : 1);
    else if (step === 2 || step === 1) setStep(step - 1);
    else if (step === 4) setStep(3);
  };

  const stepProps = {
    step,
    setStep,
    passKey,
    handlePrev,
    setPassKey,
    handleRegisterSuccess,
    registrationData,
    setRegistrationData,
    registerFormHandlers,
  };

  return (
    <AuthLayout>
      <div className="flex items-center justify-center transition-opacity duration-500 opacity-1 animate-fade-in">
        <div className="w-full sm:w-[365px] px-[15px] sm:px-0">
          <HookFormProvider onSubmit={handleRegister} defaultValues={registrationData} mode="onChange" >
            <RegisterSteps {...stepProps} />
          </HookFormProvider>
        </div>
      </div>
    </AuthLayout>
  );
};

/**
 * Handles rendering the registration steps based on the current step.
 * 
 * @param {Object} props - Component props.
 * @returns {JSX.Element} The rendered step component.
 */
const RegisterSteps: React.FC<RegisterStepsProps> = ({ step, setStep, passKey, handlePrev, setPassKey, handleRegisterSuccess, registrationData, setRegistrationData, registerFormHandlers }) => {
  const router = useRouter(); // Initialize Next.js router for navigation if needed

  // Extract functions from useFormContext to manage form state and validation
  const { reset, watch, getValues, setError, clearErrors } = useFormContext();

  useEffect(() => {
    // Register form validation handlers when the component mounts
    registerFormHandlers(setError);
  }, [registerFormHandlers]);

  useEffect(() => {
    // If registrationData is not empty and differs from the current form values, reset the form
    if (Object.keys(registrationData).length > 0 && getValues() !== registrationData) {
      reset(registrationData, { keepErrors: true }); // Preserve errors while resetting form data
    }
  }, [step]);

  useEffect(() => {
    // Clear passKey-related validation errors if passKey is provided
    if (passKey) {
      clearErrors("passKey");
    }
  }, [passKey]);

  const handlePassKeyStep = async () => {
    // Get the email from the form state
    const email = watch("email") || getValues("email");

    // If email is missing, set an error and return early
    if (!email) {
      setError("email", {
        type: "required",
        message: themeMessages.RequiredField,
      });
      return;
    }

    // Clear email errors if email is present
    clearErrors("email");

    // Retrieve password and confirm_password fields from the form state
    const password = watch("password") || getValues("password") || "";
    const confirm_password = watch("confirm_password") || getValues("confirm_password") || "";

    // Prepare data for updating registration state
    const additionalData = { email: email, password: confirm_password ? password : "" };
    const updatedData = { ...registrationData, ...additionalData };

    console.log('updatedData', updatedData); // Debugging output to check updated data

    // Update registration data with the new values
    setRegistrationData(updatedData);

    // Proceed to the next step in the registration process
    setStep(2);
  };

  const handleSetPassKey = async () => {
    try {
      // Uncomment the following lines when integrating with the authentication service
      /* 
      const response = await generateAuthOptionService({ email: watch("email") as string });
      console.log('response', response);
  
      // If the response is successful, enable passkey authentication
      if (response?.status === 200) {
        setPassKey(true);
      } 
      */

      // For now, simply enable passkey authentication
      setPassKey(true);
    } catch (error) {
      // Handle API errors gracefully and redirect if needed
      errorResponseApiHandler(error as AxiosError, router);
    }
  };

  const handleRemovePassKey = () => {
    // Disable passkey authentication when the user opts out
    setPassKey(false);
  };


  return (
    <>
      {step === 0 && <PersonalInfoStep />}

      {step === 1 && (
        <>
          <PasswordStep
            requiredPassword={!passKey}
            passKeyOptions={{
              text: "Sie möchten anstelle eines Passworts einen Passkey benutzen?",
              onClick: handlePassKeyStep,
            }}
          />
          <div className="row w-full">
            <div className="col col-12 mt-6">
              <GoogleButton onRegisterSuccess={handleRegisterSuccess} text="Mit Google Registrieren" />
            </div>
          </div>
        </>
      )}

      {step === 2 && <PassKeyStep setupPassKey={handleSetPassKey} passKey={passKey} removePassKey={handleRemovePassKey} />}

      {step === 3 && <RecoveryPhraseStep recoveryCodes={[134124, 564532, 576745, 132455, 675674, 986723]} />}

      {step === 4 && <TermsAndPrivacyStep />}

      <div className={`flex w-full mt-6 ${step > 0 ? "justify-between" : "justify-end"}`}>
        {step > 0 && <ButtonSecondary type="button" text="Zurück" onClick={handlePrev} />}
        <ButtonPrimary type="submit" text={step === 4 ? `Registrieren` : `Weiter`} /* classes="!rounded-lg" */ />
      </div>
    </>
  );
};

export default RegisterPage;