import Button from "@blueprint/frontend/components/button/button";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import Toast from "@blueprint/frontend/components/toast/toast";
import { themeMessages } from "@main/shared/constants";
import { AxiosError } from "axios";
import { Layout } from "components/layout/layout";
import { themeColors } from "constants/colorCodes";
import { themeInputSizes } from "constants/inputSizes";
import { useRouter } from "next/router";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import axiosInstance from "utils/axiosInstance";
import { errorResponseApiHandler } from "utils/errorResponseApiHandler";

interface ResetPasswordProps {
  password: string;
  confirmPassword: string;
}

const ResetPassword = () => {
  const router = useRouter();
  const { id } = router.query;
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<ResetPasswordProps>();

  const password = watch("password");

  const onSubmit: SubmitHandler<ResetPasswordProps> = async (data) => {
    try {
      const response = await axiosInstance.put("/password/resetPassword", {
        id: id,
        newPassword: data.password,
      });

      if (response.status === 200) {
        let responseData = response?.data;
        reset();
        toast.custom(<Toast message={responseData?.message} />);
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
                    startAdornment: (
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M6.55075 8.63678C6.11713 7.55522 6.07025 6.3571 6.41803 5.24496C6.76581 4.13282 7.48692 3.17486 8.45947 2.53302C9.43202 1.89117 10.5964 1.60481 11.7557 1.72233C12.915 1.83985 13.9982 2.35405 14.8221 3.17801C15.6461 4.00197 16.1603 5.08515 16.2778 6.24446C16.3953 7.40377 16.1089 8.5681 15.4671 9.54065C14.8252 10.5132 13.8673 11.2343 12.7551 11.5821C11.643 11.9299 10.4449 11.883 9.36331 11.4494L9.36336 11.4492L8.4375 12.3751H6.75V14.0626H5.0625V15.7501H2.25V12.9376L6.55088 8.63673L6.55075 8.63678Z"
                          stroke={errors?.password ? themeColors.colorD91A32 : themeColors.color0E0E0E}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          opacity="0.5"
                          d="M12.6562 5.625C12.8116 5.625 12.9375 5.49908 12.9375 5.34375C12.9375 5.18842 12.8116 5.0625 12.6562 5.0625C12.5009 5.0625 12.375 5.18842 12.375 5.34375C12.375 5.49908 12.5009 5.625 12.6562 5.625Z"
                          stroke={errors?.password ? themeColors.colorD91A32 : themeColors.color0E0E0E}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M12.6562 6.1875C13.1222 6.1875 13.5 5.80974 13.5 5.34375C13.5 4.87776 13.1222 4.5 12.6562 4.5C12.1903 4.5 11.8125 4.87776 11.8125 5.34375C11.8125 5.80974 12.1903 6.1875 12.6562 6.1875Z"
                          fill={errors?.password ? themeColors.colorD91A32 : themeColors.color0E0E0E}
                        />
                      </svg>
                    ),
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
                    startAdornment: (
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M6.55075 8.63678C6.11713 7.55522 6.07025 6.3571 6.41803 5.24496C6.76581 4.13282 7.48692 3.17486 8.45947 2.53302C9.43202 1.89117 10.5964 1.60481 11.7557 1.72233C12.915 1.83985 13.9982 2.35405 14.8221 3.17801C15.6461 4.00197 16.1603 5.08515 16.2778 6.24446C16.3953 7.40377 16.1089 8.5681 15.4671 9.54065C14.8252 10.5132 13.8673 11.2343 12.7551 11.5821C11.643 11.9299 10.4449 11.883 9.36331 11.4494L9.36336 11.4492L8.4375 12.3751H6.75V14.0626H5.0625V15.7501H2.25V12.9376L6.55088 8.63673L6.55075 8.63678Z"
                          stroke={errors?.confirmPassword ? themeColors.colorD91A32 : themeColors.color0E0E0E}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          opacity="0.5"
                          d="M12.6562 5.625C12.8116 5.625 12.9375 5.49908 12.9375 5.34375C12.9375 5.18842 12.8116 5.0625 12.6562 5.0625C12.5009 5.0625 12.375 5.18842 12.375 5.34375C12.375 5.49908 12.5009 5.625 12.6562 5.625Z"
                          stroke={errors?.confirmPassword ? themeColors.colorD91A32 : themeColors.color0E0E0E}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M12.6562 6.1875C13.1222 6.1875 13.5 5.80974 13.5 5.34375C13.5 4.87776 13.1222 4.5 12.6562 4.5C12.1903 4.5 11.8125 4.87776 11.8125 5.34375C11.8125 5.80974 12.1903 6.1875 12.6562 6.1875Z"
                          fill={errors?.confirmPassword ? themeColors.colorD91A32 : themeColors.color0E0E0E}
                        />
                      </svg>
                    ),
                  }}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="col-span-2">
                <Button text="Absenden" type="submit" color="secondary" classes="w-full" />
              </div>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};
export default ResetPassword;
