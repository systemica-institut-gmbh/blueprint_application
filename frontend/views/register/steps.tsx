import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import GoogleButton from "@blueprint/frontend/components/googleButton/googleButton";
import { useFormContext } from "@blueprint/frontend/components/hookForm/hookForm";
import PassKeyStep from "@blueprint/frontend/components/register/passkeyStep";
import PasswordStep from "@blueprint/frontend/components/register/passwordStep";
import PersonalInfoStep from "@blueprint/frontend/components/register/personalInfoStep";
import RecoveryPhraseStep from "@blueprint/frontend/components/register/recoveryPhraseStep";
import TermsAndPrivacyStep from "@blueprint/frontend/components/register/termsAndPrivacyStep";
import { generateAuthOptionService } from "@blueprint/frontend/services/auth/authService";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { OAuthSuccess } from "@blueprint/shared/interfaces/generalInterface";
import { themeMessages } from "@shared/constants";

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
 * Handles rendering the registration steps based on the current step.
 * @param {RegisterStepsProps} props - Component props.
 * @returns {JSX.Element} The rendered step component.
 */
const RegisterSteps: React.FC<RegisterStepsProps> = ({
    step,
    setStep,
    passKey,
    handlePrev,
    setPassKey,
    handleRegisterSuccess,
    registrationData,
    setRegistrationData,
    registerFormHandlers,
}) => {
    const router = useRouter(); // Initialize Next.js router for navigation

    // Extract functions from useFormContext to manage form state and validation
    const { reset, watch, getValues, setError, clearErrors } = useFormContext();

    const [recoveryCodes, setRecoveryCodes] = useState([134124, 564532, 576745, 132455, 675674, 986723])

    /** Registers form validation handlers on component mount. */
    useEffect(() => {
        registerFormHandlers(setError);
    }, [registerFormHandlers]);

    /** Resets form when registration data changes to match stored values. */
    useEffect(() => {
        if (Object.keys(registrationData).length > 0 && getValues() !== registrationData) {
            reset(registrationData, { keepErrors: true });
        }
    }, [step]);

    /** Clears passKey-related validation errors when passKey is set. */
    useEffect(() => {
        if (passKey) {
            clearErrors("passKey");
        }
    }, [passKey]);

    /**
     * Handles moving to the passkey step, validating email before proceeding.
     */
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
        const additionalData = { email, password: confirm_password ? password : "" };
        const updatedData = { ...registrationData, ...additionalData };


        // Update registration data with the new values
        setRegistrationData(updatedData);
        // Proceed to the next step in the registration process
        setStep(2);
    };

    /**
     * Enables passkey authentication.
     */
    const handleSetPassKey = async () => {
        try {
            /* Uncomment when integrating authentication service
            const response = await generateAuthOptionService({ email: watch("email") as string });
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

    /**
     * Disables passkey authentication.
     */
    const handleRemovePassKey = () => {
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

            {step === 3 && <RecoveryPhraseStep recoveryCodes={recoveryCodes} />}

            {step === 4 && <TermsAndPrivacyStep />}

            <div className={`flex w-full mt-6 ${step > 0 ? "justify-between" : "justify-end"}`}>
                {step > 0 && <ButtonSecondary type="button" text="Zurück" onClick={handlePrev} />}
                <ButtonPrimary type="submit" text={step === 4 ? `Registrieren` : `Weiter`} />
            </div>
        </>
    );
};

export default RegisterSteps;