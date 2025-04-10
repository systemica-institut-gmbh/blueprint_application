"use client";

import { z } from "zod";
import { UseFormReturn, ZodFormWrapper } from "@/components/form/zod-form-wrapper";
import { Button } from "@/components/ui/button";
import useApi from "@/hooks/use-api";
import { useMutation } from "@tanstack/react-query";
import { useRef, useState } from "react";
import GoogleButton from "@/components/auth/google-button";
import EmailStep from "@blueprint/frontend/pages/auth/email-step";
import VerifyEmailStep from "@blueprint/frontend/pages/auth/signup/verify-email-step";
import { emailSchema, EmailSchemaType, loginSchema, LoginSchemaType } from "@/lib/schemas/auth";

export default function AuthenticationSteps() {
    const apiRequest = useApi();
    const TOTAL_STEPS = 6;
    const [step, setStep] = useState(1);
    const [registrationData, setRegistrationData] = useState<Partial<LoginSchemaType>>({ email: "" });

    // Create ref with an explicit union type of all possible form types
    type StepFormTypes = UseFormReturn<EmailSchemaType> | UseFormReturn<LoginSchemaType>;
    const formRef = useRef<StepFormTypes | null>(null);

    const schema = (step: number) => {
        if (step === 1) return emailSchema;
        if (step === 2) return loginSchema;
        return loginSchema;
    };

    const currentSchema = schema(step);

    const { mutate, isPending } = useMutation({
        mutationKey: ["login"],
        mutationFn: async (data: LoginSchemaType) => {
            return await apiRequest.post("/auth/login", data);
        },
        onSuccess: () => {
            if (formRef.current) {
                formRef.current.reset();
            }
        },
        onError: (error) => {
            console.log('error', error);
        },
    });

    // This function handles form submission for all steps
    const handleSubmit = (values: Record<string, unknown>) => {
        // Merge new values with existing data
        const updatedData = { ...registrationData, ...values };
        setRegistrationData(updatedData);

        if (step < TOTAL_STEPS) {
            // Just go to next step
            handleNext();
        } else {
            // On final step, submit the complete data if valid
            if (updatedData.email && updatedData.otp) {
                mutate(updatedData as LoginSchemaType);
            }
        }
    };

    const handleNext = () => {
        setStep((prevStep) => prevStep + 1);
    };

    const handleOtpBack = () => {
        setStep(1);
    };

    const handleResendOtp = () => {
        // Implementation for resending OTP
    };

    return (
        <div className="flex min-h-screen w-full items-start justify-center mt-24 p-6 md:p-10">
            <div className="w-[348px] max-w-sm">
                <ZodFormWrapper
                    // Cast formRef to unknown first to satisfy TypeScript
                    formRef={formRef as React.RefObject<UseFormReturn<z.infer<typeof currentSchema>> | null>}
                    schema={currentSchema}
                    onSubmit={handleSubmit}
                    defaultValues={registrationData}
                    key={`form-step-${step}`}
                >
                    {(form) => (
                        <div className="space-y-6">
                            {step === 1 && (
                                <EmailStep form={form as UseFormReturn<EmailSchemaType>} />
                            )}

                            {step === 2 && (
                                <VerifyEmailStep
                                    form={form as unknown as UseFormReturn<LoginSchemaType>}
                                    onBack={handleOtpBack}
                                    onResend={handleResendOtp}
                                />
                            )}

                            <div className="space-y-4">
                                <Button type="submit" className="w-full" disabled={isPending}>
                                    {step === TOTAL_STEPS ? "Submit" : "Next"}
                                </Button>
                            </div>

                            {step === 1 && (
                                <>
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-2">
                                            <div className="flex-1 h-px bg-subtext"></div>
                                            <div className="whitespace-nowrap text-subtext">oder</div>
                                            <div className="flex-1 h-px bg-subtext"></div>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <GoogleButton text="Continue with Google" />
                                    </div>
                                </>
                            )}
                        </div>
                    )}
                </ZodFormWrapper>
            </div>
        </div>
    );
}
