import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { UserSettingValues } from "@blueprint/shared/interfaces/userInterface";
import { useFormContext } from "@blueprint/frontend/components/hookForm/hookForm";
import { themeMessages } from "@shared/constants";
import { AuthContext } from "context/auth.context";
import { useRouter } from "next/router";
import { useContext, useEffect } from "react";
import zxcvbn from "zxcvbn";

/**
 * `ChangeLogin` component provides a form for updating user login details,
 * including email and password. It includes fields for old and new passwords
 * and performs validation on the input values.
 *
 * @returns {JSX.Element} The rendered `ChangeLogin` component with fields for updating user login details.
 */
const ChangeLogin = () => {
  const router = useRouter();
  const { state: AuthState, dispatch: AuthDispatch } = useContext(AuthContext) || {
    state: { userData: { email: "" } },
    dispatch: () => {},
  };

  const authStateUserData = AuthState?.userData as UserSettingValues;

  const {
    register,
    setValue,
    getValues,
    formState: { errors },
  } = useFormContext();

  /**
   * Initializes form values based on the current user settings,
   * specifically setting the email field.
   */
  useEffect(() => {
    setValue("email" as keyof typeof authStateUserData, authStateUserData.email, {
      shouldValidate: true,
    });
  }, [authStateUserData, setValue]);

  /**
   * Navigates back to the previous page.
   */
  const handleBack = () => {
    router.back();
  };

  return (
    <>
      <p className={`font-bold text-xl text-color0E0E0E interFonts pt-3 pb-6`}>Log-in ändern</p>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="md:col-span-1">
          {/* TextInput for email with validation */}
          <TextInput
            label="Email Ihres Nutzerkontos*"
            fullWidth
            register={register("email", {
              required: themeMessages.RequiredField,
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
                message: themeMessages.EmailValidation,
              },
            })}
            error={!!errors.email}
            errorMessage={errors?.email?.message as string}
            onChange={(e) => {
              setValue &&
                setValue("email", e.target.value, {
                  shouldValidate: true,
                });
            }}
            InputLabelProps={{
              shrink: authStateUserData?.email ? true : undefined,
            }}
          />
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        <div className="md:col-span-1">
          {/* TextInput for old password with validation */}
          <TextInput
            type="password"
            label="Altes Passwort"
            fullWidth
            register={register("password", {
              required: getValues && getValues("newPassword") ? themeMessages.RequiredField : false,
              validate: (value) => {
                // Password strength validation using zxcvbn
                return value && value?.score < 3 ? themeMessages.PasswordStrong : true;
              },
            })}
            error={!!errors.password}
            errorMessage={errors?.password?.message as string}
            onChange={(e) => {
              setValue &&
                setValue("password", e.target.value, {
                  shouldValidate: true,
                });
            }}
          />
        </div>
        <div className="md:col-span-1">
          {/* TextInput for new password with validation */}
          <TextInput
            type="password"
            label="Neues Passwort"
            fullWidth
            register={register("newPassword", {
              required: getValues && getValues("password") ? themeMessages.RequiredField : false,
              validate: (value) => {
                // Password strength validation using zxcvbn
                return value && zxcvbn(value)?.score < 3 ? themeMessages.PasswordStrong : true;
              },
            })}
            error={!!errors.newPassword}
            errorMessage={errors?.newPassword?.message as string}
            onChange={(e) => {
              setValue &&
                setValue("newPassword", e.target.value, {
                  shouldValidate: true,
                });
            }}
          />
        </div>
      </div>

      {/* Footer with navigation buttons */}
      <div className="pt-8 grid grid-cols-12">
        <div className="col-span-6 text-left">
          <ButtonSecondary type="button" text="Zurück" onClick={handleBack} />
        </div>
        <div className="col-span-6 text-right">
          <ButtonPrimary type="submit" text="Bestätigen" />
        </div>
      </div>
    </>
  );
};

export default ChangeLogin;
