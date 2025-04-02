"use client";

import { useContext, useEffect, useState } from "react";
import { SubmitHandler } from "react-hook-form";
import { useRouter } from "next/navigation";
import { AxiosError } from "axios";
import jwt from "jsonwebtoken";
import { TokenPayload } from "@blueprint/shared/interfaces/contextInterface";
import { OAuthSuccess } from "@blueprint/shared/interfaces/generalInterface";
import { loginService, validateOtpService } from "@blueprint/frontend/services/auth/authService";
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import TotpInput from "@blueprint/frontend/components/totpInput/totpInput";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import LoginForm from "@blueprint/frontend/components/login/login";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { AuthLayout } from "components/layout/layout";
import { HeaderContext } from "context/header.context";
import { AuthContext } from "context/auth.context";

/**
 * LoginPage component handles user login functionality.
 * It interacts with an API to authenticate users and manage redirections.
 *
 * @component
 * @param {Object} props - The component properties.
 * @returns {JSX.Element} - The JSX representation of the LoginPage component.
 */
const LoginPage = () => {
    const router = useRouter();
    const { dispatch: HeaderDispatch } = useContext(HeaderContext) || {
        dispatch: () => { },
    };

    const { state: AuthState, dispatch: AuthDispatch } = useContext(AuthContext) || {
        state: { userData: null },
        dispatch: () => { },
    };

    const [tfaEnabled, setTfaEnabled] = useState(false);

    const handleLogin = async (data: { [key: string]: string | number }): Promise<boolean | undefined> => {
        try {
            const response = await loginService({
                email: data.email,
                password: data.password,
            });

            if (response.status === 200) {
                let responseData = response?.data?.data;
                if (!responseData.tfaEnabled) {
                    setTfaEnabled(false);
                    setAuthandRedirects(responseData);
                } else {
                    AuthDispatch({
                        type: "LOGIN",
                        payload: {
                            isLoggedin: true,
                            userData: responseData,
                            roleData: responseData?.roleId,
                        },
                    });
                    setTfaEnabled(true);
                }
                return true;
            } else {
                return false;
            }
        } catch (error: unknown) {
            errorResponseApiHandler(error as AxiosError, router);
            return false;
        }
    };

    const setAuthandRedirects = (responseData: any) => {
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

        // Redirect based on user role and information
        return router.push("/app/dashboard");
    };

    // Check if the user is logged in by validating the token
    useEffect(() => {
        const token = localStorage.getItem(`${process.env.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-token`);

        // If no token, redirect to logout
        if (!token) {
            return;
        }

        try {
            // Decode and verify token
            const decodedToken = jwt.decode(token) as TokenPayload;
            const expirationTime = decodedToken.exp * 1000; // Convert expiration time to milliseconds
            const currentTime = Date.now();

            if (currentTime < expirationTime) {
                router.push("/");
            }
        } catch (error) {
            // Token is invalid, redirect to logout
            router.push("/logout");
        }
    }, [router]);

    /**
     * Handles the submission of the TOTP form.
     *
     * @param {Object} data - The form data containing the OTP code.
     * @param {string} data.appCode - The OTP code entered by the user.
     * @returns {Promise<boolean>} Resolves to true if the submission is successful, false otherwise.
     */
    const handleTotpSubmit: SubmitHandler<{ appCode: string }> = async (data) => {
        try {
            // Extract OTP code from form data
            const otp = data?.appCode;
            // Send the OTP for validation
            const response = await validateOtpService({
                id: AuthState?.userData?._id,
                otp,
                isLogin: true,
            });

            if (response.status === 200) {
                // If successful, handle authentication and redirection
                let responseData = response?.data?.data;
                setAuthandRedirects(responseData);
            }
            return true;
        } catch (error) {
            // Handle any errors during the request
            errorResponseApiHandler(error as AxiosError, router);
            return false;
        }
    };

    const handleLoginSuccess = async (response: OAuthSuccess) => {
        try {
            const loginRes = await loginService({
                googleCode: response.credential,
            });
            if (loginRes.status === 200) {
                let loginResData = loginRes?.data?.data;
                if (!loginResData.tfaEnabled) {
                    setTfaEnabled(false);
                    setAuthandRedirects(loginResData);
                } else {
                    AuthDispatch({
                        type: "LOGIN",
                        payload: {
                            isLoggedin: true,
                            userData: loginResData,
                            roleData: loginResData?.roleId,
                        },
                    });
                    setTfaEnabled(true);
                }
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
        <AuthLayout>
            <div className="flex items-center justify-center transition-opacity duration-500 opacity-1 animate-fade-in">
                <div className="w-full sm:w-[348px] px-[15px] sm:px-0">
                    {!tfaEnabled && (
                        <LoginForm
                            onSubmit={handleLogin}
                            passwordResetOption={{
                                text: "Sie haben Ihr Passwort vergessen?",
                                onPasswordReset: () => {
                                    router.push("/password-reset");
                                },
                            }}
                            registerOption={{
                                text: "Sie haben noch kein Konto bei uns? Jetzt registrieren.",
                                onRegister: () => {
                                    router.push("/register");
                                },
                            }}
                            loginWithGoogle={{
                                onLoginSuccess: handleLoginSuccess,
                                onLoginFailure: () => { },
                            }}
                        />
                    )}

                    {tfaEnabled && (
                        <HookFormProvider onSubmit={handleTotpSubmit}>
                            <div className="row w-full">
                                <div className="col col-12">
                                    <label className="text-xl font-medium items-center flex text-color0E0E0E">Geben Sie Ihren Code ein, um 2FA zu aktivieren</label>
                                </div>
                                <div className="col col-12 mt-6">
                                    <TotpInput />
                                </div>
                                <div className="pt-8 grid grid-cols-12">
                                    <div className="col-span-6 text-left">
                                        <ButtonSecondary
                                            text="Abbrechen"
                                            onClick={() => {
                                                setTfaEnabled(false);
                                            }}
                                        />
                                    </div>

                                    <div className="col-span-6 text-right">
                                        <ButtonPrimary type="submit" text="Bestätigen" />
                                    </div>
                                </div>
                            </div>
                        </HookFormProvider>
                    )}
                </div>
            </div>
        </AuthLayout>
    );
};

export default LoginPage;