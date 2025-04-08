import { Dispatch, SetStateAction, useEffect, useState } from "react";
import axios, { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import ButtonPrimaryDisabled from "@blueprint/frontend/components/button/buttonPrimaryDisabled";
import GoogleButton from "@blueprint/frontend/components/googleButton/googleButton";
import { useFormContext } from "@blueprint/frontend/components/hookForm/hookForm";
import AuthEmailStep from "@blueprint/frontend/components/auth/authEmailStep";
import VerifyEmailStep from "@blueprint/frontend/components/auth/verifyEmailStep";
import PassKeyStep from "@blueprint/frontend/components/auth/passkeyStep";
import PasswordStep from "@blueprint/frontend/components/auth/passwordStep";
import PersonalInfoStep from "@blueprint/frontend/components/auth/personalInfoStep";
import RecoveryPhraseStep from "@blueprint/frontend/components/auth/recoveryPhraseStep";
import TermsAndPrivacyStep from "@blueprint/frontend/components/auth/termsAndPrivacyStep";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { OAuthSuccess } from "@blueprint/shared/interfaces/generalInterface";
import { themeInputSizes } from "@blueprint/frontend/constants/inputSizes";
import { generateAuthOptionService } from "@blueprint/frontend/services/auth/passkeyService";
import { startRegistration } from '@simplewebauthn/browser';

interface RegisterStepsProps {
    step: number;
    setStep: Dispatch<SetStateAction<number>>;
    passKey: boolean;
    setPassKey: Dispatch<SetStateAction<boolean>>;
    handleRegisterSuccess: (response: OAuthSuccess) => Promise<boolean | undefined>;
    registrationData: { [key: string]: string | number };
    setRegistrationData: Dispatch<SetStateAction<{ [key: string]: string | number }>>;
    registerFormHandlers: (setError: (name: string, error: { type: string; message: string }) => void) => void;
    isCodeDownloaded: number;
    setIscodeDownloaded: Dispatch<SetStateAction<number>>;
    isSignup: boolean;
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
    setPassKey,
    handleRegisterSuccess,
    registrationData,
    setRegistrationData,
    registerFormHandlers,
    isCodeDownloaded,
    setIscodeDownloaded,
    isSignup,
}) => {
    const router = useRouter(); // Initialize Next.js router for navigation

    const baseUrl = window.location.origin

    // Extract functions from useFormContext to manage form state and validation
    const { reset, watch, getValues, setError, clearErrors, unregister } = useFormContext();

    const email = getValues("email") || "";

    const [recoveryCodes, setRecoveryCodes] = useState([134124, 564532, 576745, 132455, 675674, 986723])

    /** Registers form validation handlers on component mount. */
    useEffect(() => {
        registerFormHandlers(setError);
    }, [registerFormHandlers]);

    /** Resets form when registration data changes to match stored values. */
    useEffect(() => {
        reset(registrationData, {
            keepValues: true,
            keepDirty: true,
        });

        // Unregister otp when not on step 1
        if (step !== 1) {
            unregister("otp");
        }

        clearErrors();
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
        // Retrieve password and confirm_password fields from the form state
        const password = watch("password") || getValues("password") || "";
        const confirm_password = watch("confirm_password") || getValues("confirm_password") || "";

        // Prepare data for updating registration state
        const additionalData = { email, password: confirm_password ? password : "" };
        const updatedData = { ...registrationData, ...additionalData };

        // Update registration data with the new values
        setRegistrationData(updatedData);
        // Proceed to the next step in the registration process
        setStep(4);
    };

    /**
     * Enables passkey authentication.
     */
    const handleSetPassKey = async () => {
        try {
            /* Uncomment when integrating authentication service */
            /* const email = "shweta.sangani30@gmail.com";
            const firstName = getValues("firstName") || "shweta";
            const lastName = getValues("lastName") || "sangani";
            
            const response = await generateAuthOptionService({ email: email as string, firstName: firstName, lastName: lastName });
            if (response?.status === 201) {
                const options = response.data?.data
                console.log('options', options)
                if (!options) throw new Error("Missing passkey registration options");

                // Step 2: Start browser registration
                const attResp = await startRegistration(options);

                // 3. Send the response back to your backend to verify and save
                const { data: verificationResult } = await axios.post('/api/verify-registration', {
                    username: email,
                    attestationResponse: attResp,
                });

                if (verificationResult.success) {
                    console.log('✅ Passkey registered successfully');
                    // Optionally: setPassKey(true) or show success UI
                } else {
                    console.warn('❌ Passkey registration failed', verificationResult);
                }
                setPassKey(true);
            } */
            // For now, simply enable passkey authentication
            setPassKey(true);
        } catch (error) {
            console.log('error', error)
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

    const handlePassKeyBackStep = () => {
        setStep(3);
    }

    const handleOtpBack = () => {
        setStep(0);
        clearErrors();
    }
    const handleResendOtp = () => {

    }

    return (
        <>
            {step === 0 && <AuthEmailStep />}

            {step === 1 && !isSignup && <>Input flow for password</>}

            {/* signup flow */}
            {step === 1 && isSignup && <VerifyEmailStep onBack={handleOtpBack} onResend={handleResendOtp} />}

            {step === 2 && isSignup && <PersonalInfoStep />}

            {step === 3 && isSignup && (
                <PasswordStep
                    passKeyOptions={{
                        text: "Sie möchten anstelle eines Passworts einen Passkey benutzen?",
                        onClick: handlePassKeyStep,
                    }}
                />
            )}

            {step === 4 && isSignup &&
                <PassKeyStep
                    setupPassKey={handleSetPassKey}
                    passKey={passKey}
                    removePassKey={handleRemovePassKey}
                    passwordOptions={{
                        text: "Sie möchten anstelle eines Passkey einen Passworts benutzen?",
                        onClick: handlePassKeyBackStep,
                    }}
                />
            }

            {step === 5 && isSignup && <RecoveryPhraseStep recoveryCodes={recoveryCodes} isCodeDownloaded={isCodeDownloaded} setIscodeDownloaded={setIscodeDownloaded} />}

            {step === 6 && isSignup && <TermsAndPrivacyStep termsLink={`${baseUrl}/n/Allgemeine-Geschaeftsbedingungen`} privacyLink={`${baseUrl}/n/Impressum-und-Datenschutz`} />}

            {isSignup &&
                <div className="row w-full mt-6">
                    {((step !== 4) || (step === 4 && passKey)) &&
                        <ButtonPrimary type="submit" text={step === 6 ? `Registrieren` : `Weiter`} classes={`w-full !text-base !font-semibold ${themeInputSizes.InputStyle === 2 ? "!rounded-md" : ""}`} />
                    }
                    {step === 4 && !passKey &&
                        <ButtonPrimaryDisabled type="submit" text="Weiter" classes={`w-full !text-base !font-semibold ${themeInputSizes.InputStyle === 2 ? "!rounded-md" : ""}`} />
                    }
                </div>
            }

            {!isSignup &&
                <ButtonPrimary type="submit" text={step === 6 ? `Registrieren` : `Weiter`} classes={`w-full !text-base !font-semibold ${themeInputSizes.InputStyle === 2 ? "!rounded-md" : ""}`} />
            }

            {step === 0 &&
                <>
                    <div className="flex items-center gap-2 mt-4">
                        <div className="flex-1 h-px bg-color989898"></div>
                        <div className="whitespace-nowrap text-color989898">oder</div>
                        <div className="flex-1 h-px bg-color989898"></div>
                    </div>
                    <div className="row w-full">
                        <div className="col col-12 mt-4">
                            <GoogleButton onRegisterSuccess={handleRegisterSuccess} text="Weiter mit Google" classes={`${themeInputSizes.InputStyle === 2 ? "!rounded-md" : ""}`} />
                        </div>
                    </div>
                </>
            }
        </>
    );
};

export default RegisterSteps;