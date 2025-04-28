"use client";

import { useContext } from "react";
import { useFormContext } from "@blueprint/frontend/components/hookForm/hookForm";
import { UserSettingValues } from "@blueprint/shared/interfaces/user/userInterface";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { themeMessages } from "@blueprint/shared/constants";
import { AuthContext } from "context/auth.context";

/**
 * The PersonalDetails component renders a form section for personal information.
 * It includes fields for title, first name, last name, phone number, website, and job title.
 * It uses the context to get the current user data and the form context for handling form inputs.
 *
 * @returns {JSX.Element} The rendered PersonalDetails component.
 */
const PersonalDetails = () => {
  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: { email: "" } },
  };

  const authStateUserData = AuthState?.userData as UserSettingValues;

  const {
    register,
    setValue,
    formState: { errors },
  } = useFormContext();

  return (
    <>
      <p className={`font-bold text-xl text-color0E0E0E interFonts pt-3 pb-6`}>
        Persönliche Angaben
      </p>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="md:col-span-1">
          <TextInput
            label="Titel"
            fullWidth
            register={register("titel")}
            error={!!errors?.titel}
            errorMessage={errors?.titel?.message as string}
            InputLabelProps={{
              shrink: authStateUserData?.title ? true : undefined,
            }}
            multiline
          />
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        <div className="md:col-span-1">
          <TextInput
            label="Vorname*"
            fullWidth
            register={register("vorname", {
              required: themeMessages.RequiredField,
            })}
            error={!!errors?.vorname}
            errorMessage={errors?.vorname?.message as string}
            InputLabelProps={{
              shrink: authStateUserData?.firstName ? true : undefined,
            }}
            multiline
          />
        </div>
        <div className="md:col-span-1">
          <TextInput
            label="Nachname*"
            fullWidth
            register={register("nachname", {
              required: themeMessages.RequiredField,
            })}
            error={!!errors?.nachname}
            errorMessage={errors?.nachname?.message as string}
            InputLabelProps={{
              shrink: authStateUserData?.lastName ? true : undefined,
            }}
            multiline
          />
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        <div className="md:col-span-1">
          <TextInput
            label="Telefonnummer*"
            fullWidth
            register={register("telefonnummer", {
              required: themeMessages.RequiredField,
              pattern: {
                value: /^(\+\d{1,3}[- ]?)?[\d ]*$/,
                message: themeMessages.InvalidTelefon,
              },
            })}
            error={!!errors?.telefonnummer}
            errorMessage={errors?.telefonnummer?.message as string}
            InputLabelProps={{
              shrink: authStateUserData?.contactNumber ? true : undefined,
            }}
            multiline
          />
        </div>
        <div className="md:col-span-1">
          <TextInput
            label="Website"
            fullWidth
            register={register("website", {
              required: false,
              pattern: {
                value:
                  /^(?!https?:\/\/)(?:www\.)?(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(?:\/\S*)?$/,
                message: themeMessages.ValidLink,
              },
            })}
            error={!!errors?.website}
            errorMessage={errors?.website?.message as string}
            onChange={(e) => {
              setValue &&
                setValue("website", e?.target?.value, {
                  shouldValidate: true,
                });
            }}
            InputProps={{
              startAdornment: <p>https://</p>,
            }}
            InputLabelProps={{
              shrink: authStateUserData?.website ? true : undefined,
            }}
            multiline
          />
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        <div className="md:col-span-2">
          <TextInput
            type="text"
            label="Berufsbezeichnung*"
            fullWidth
            register={register("berufsbezeichnung", {
              required: themeMessages.RequiredField,
            })}
            error={!!errors?.berufsbezeichnung}
            errorMessage={errors?.berufsbezeichnung?.message as string}
            InputLabelProps={{
              shrink: authStateUserData?.jobTitle ? true : undefined,
            }}
            multiline
          />
        </div>
      </div>
    </>
  );
};

export default PersonalDetails;
