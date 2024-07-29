// AccountDetails.tsx
import { useFormContext } from "@blueprint/frontend/components/hookForm/hookForm";
import { useContext } from "react";
import zxcvbn from "zxcvbn";
import { AuthContext } from "context/auth.context";
import { UserSettingValues } from "@main/shared/interfaces/userInterface";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { themeMessages } from "@main/shared/constants";

const AccountDetails = () => {
  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: { email: "" } },
  };

  const authStateUserData = AuthState?.userData as UserSettingValues;

  const {
    register,
    setValue,
    getValues,
    formState: { errors },
  } = useFormContext();

  return (
    <>
      <p className={`font-bold text-xl text-color0E0E0E interFonts pt-10 pb-6`}>Kontodaten</p>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="md:col-span-1">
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
          <TextInput
            type="password"
            label="Altes Passwort"
            fullWidth
            register={register("password", {
              required: getValues && getValues("newPassword") ? themeMessages.RequiredField : false,
              validate: (value) => {
                return value && zxcvbn(value)?.score < 3 ? themeMessages.PasswordStrong : true;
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
          <TextInput
            type="password"
            label="Neues Passwort"
            fullWidth
            register={register("newPassword", {
              required: getValues && getValues("password") ? themeMessages.RequiredField : false,
              validate: (value) => {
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
    </>
  );
};

export default AccountDetails;
