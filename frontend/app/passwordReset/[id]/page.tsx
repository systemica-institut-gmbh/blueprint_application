"use client";

import { SubmitHandler, useForm } from "react-hook-form";
import { AxiosError } from "axios";
import { useParams, useRouter } from "next/navigation";
import { themeInputSizes } from "@blueprint/frontend/constants/inputSizes";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import { PasswordIcon } from "@blueprint/frontend/components/icons/icons";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { resetPasswordService } from "@blueprint/frontend/services/auth/authService";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { themeMessages } from "@blueprint/shared/constants";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import { Layout } from "components/layout/layout";

/**
 * Interface for the form data required to reset the password.
 */
interface ResetPasswordProps {
  password: string;
  confirmPassword: string;
}

/**
 * ResetPassword component that provides a form for users to reset their password.
 *
 * This component handles form submission for resetting the password, displays errors,
 * and provides user feedback via toast notifications.
 *
 * @returns {JSX.Element} The rendered component.
 */
const ResetPassword = () => {
  const router = useRouter();
  const { id } = useParams();

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<ResetPasswordProps>();

  // Watch the password field to validate confirmation password
  const password = watch("password");

  /**
   * Handles form submission to reset the user's password.
   *
   * @param {ResetPasswordProps} data - The form data.
   * @returns {Promise<void>} Resolves when the password reset process is complete.
   */
  const onSubmit: SubmitHandler<ResetPasswordProps> = async (data) => {
    try {
      // Call the service to reset the password
      const response = await resetPasswordService({
        id: id,
        newPassword: data.password,
      });

      if (response.status === 200) {
        // Reset form fields and show success message
        let responseData = response?.data;
        reset();
        toast.custom(<Toast message={responseData?.message} />);
        // Optionally, reload the page or redirect
        // return router.reload();
      }
    } catch (error: unknown) {
      errorResponseApiHandler(error as AxiosError, router);
    }
  };

  return (
    <Layout>
      <div className="main-content">
        <div className="flex items-center justify-center">
          <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="col-span-2">
                <TextInput
                  label="Passwort"
                  type="password"
                  register={register("password", {
                    required: themeMessages.RequiredField,
                  })}
                  error={!!errors.password}
                  errorMessage={errors?.password?.message as string}
                  fullWidth
                  sx={{
                    "& .MuiFormLabel-root": {
                      ml: themeInputSizes.InputStyle === 1 ? 2.5 : 0,
                      mt: themeInputSizes.InputStyle === 1 ? 0.2 : 0,
                      fontSize: "14px !important",
                      fontWeight: 500,
                      fontFamily: "Inter Tight",
                      color: themeColors.color0E0E0E,
                    },
                    "input": {
                      ml: 0.5,
                    },
                  }}
                  InputProps={{
                    startAdornment: <PasswordIcon color={errors?.password ? themeColors.colorD91A32 : themeColors.color0E0E0E} />,
                  }}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="col-span-2">
                <TextInput
                  label="Bestätige Passwort"
                  type="password"
                  register={register("confirmPassword", {
                    required: themeMessages.RequiredField,
                    validate: (value) => value === password || "Passwörter stimmen nicht überein",
                  })}
                  error={!!errors.confirmPassword}
                  errorMessage={errors?.confirmPassword?.message as string}
                  fullWidth
                  sx={{
                    "& .MuiFormLabel-root": {
                      ml: themeInputSizes.InputStyle === 1 ? 2.5 : 0,
                      mt: themeInputSizes.InputStyle === 1 ? 0.2 : 0,
                      fontSize: "14px !important",
                      fontWeight: 500,
                      fontFamily: "Inter Tight",
                      color: themeColors.color0E0E0E,
                    },
                    "input": {
                      ml: 0.5,
                    },
                  }}
                  InputProps={{
                    startAdornment: <PasswordIcon color={errors?.confirmPassword ? themeColors.colorD91A32 : themeColors.color0E0E0E} />,
                  }}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="col-span-2">
                <ButtonSecondary type="submit" text="Absenden" classes="w-full !font-semibold !text-md" />
              </div>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default ResetPassword;
