"use client";

// AddressDetails.tsx
import { useContext } from "react";
import { MenuItem } from "@mui/material";
import { UserSettingValues } from "@blueprint/shared/interfaces/user/userInterface";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { useFormContext } from "@blueprint/frontend/components/hookForm/hookForm";
import { themeMessages } from "@blueprint/shared/constants";
import { AuthContext } from "context/auth.context";

/**
 * AddressDetails Component renders a form to input and update address and payment details.
 * It includes fields for street address, postal code, city, country, and payment method.
 *
 * @param {Object} props - The component props.
 * @param {Function} props.setZahlungsmethode - Callback to set the payment method.
 * @param {string} props.zahlungsmethode - Current payment method.
 * @returns {JSX.Element} The rendered component.
 */
const AddressDetails: React.FC<{
  setZahlungsmethode: (value: string) => void;
  zahlungsmethode: string;
}> = ({ setZahlungsmethode, zahlungsmethode }) => {
  // Fetching authentication context state
  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: { email: "" } },
  };

  const authStateUserData = AuthState?.userData as UserSettingValues;

  // Destructuring form methods and state from useFormContext
  const {
    register,
    setValue,
    formState: { errors },
  } = useFormContext();

  return (
    <>
      <p className={`font-bold text-xl text-color0E0E0E interFonts pt-10 pb-6`}>
        Rechnungsanschrift
      </p>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="md:col-span-1">
          {/* TextInput for street address with validation */}
          <TextInput
            label="Strasse und Hausnummer*"
            fullWidth
            register={register("strasse_und_hausnummer", {
              required: themeMessages.RequiredField,
            })}
            error={!!errors.strasse_und_hausnummer}
            errorMessage={errors?.strasse_und_hausnummer?.message as string}
            InputLabelProps={{
              shrink: authStateUserData?.strasse_und_hausnummer
                ? true
                : undefined,
            }}
            multiline
          />
        </div>
        <div className="md:col-span-1">
          {/* TextInput for postal code with validation */}
          <TextInput
            type="number"
            label="PLZ*"
            fullWidth
            register={register("plz", {
              required: themeMessages.RequiredField,
            })}
            error={!!errors.plz}
            errorMessage={errors?.plz?.message as string}
            onChange={(e) => {
              const value = e.target.value;
              setValue &&
                setValue("plz", parseInt(value.slice(0, 5)), {
                  shouldValidate: true,
                });
            }}
            InputLabelProps={{
              shrink: authStateUserData?.plz ? true : undefined,
            }}
          />
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        <div className="md:col-span-1">
          {/* TextInput for city with validation */}
          <TextInput
            label="Ort*"
            fullWidth
            register={register("ort", {
              required: themeMessages.RequiredField,
            })}
            error={!!errors.ort}
            errorMessage={errors?.ort?.message as string}
            InputLabelProps={{
              shrink: authStateUserData?.ort ? true : undefined,
            }}
            multiline
          />
        </div>
        <div className="md:col-span-1">
          {/* TextInput for country with validation */}
          <TextInput
            label="Land*"
            fullWidth
            register={register("land", {
              required: themeMessages.RequiredField,
            })}
            error={!!errors.land}
            errorMessage={errors?.land?.message as string}
            InputLabelProps={{
              shrink: authStateUserData?.land ? true : undefined,
            }}
            multiline
          />
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        <div className="md:col-span-1">
          {/* TextInput for payment method with select options */}
          <TextInput
            label="Zahlungsmethode*"
            fullWidth
            register={register("zahlungsmethode", {
              required: themeMessages.RequiredField,
            })}
            error={!!errors.zahlungsmethode}
            errorMessage={errors?.zahlungsmethode?.message as string}
            select={true}
            value={zahlungsmethode}
            onChange={(e) => {
              setValue &&
                setValue("zahlungsmethode", e?.target?.value || "", {
                  shouldValidate: true,
                });

              setZahlungsmethode &&
                setZahlungsmethode(e?.target?.value ?? null);
            }}
            SelectProps={{
              native: false,
              renderValue: (selected) => {
                switch (selected) {
                  case "Lastschrift":
                    return "Lastschrift";
                  case "Überweisung":
                    return "Überweisung";
                  default:
                    return "";
                }
              },
            }}
            InputLabelProps={{
              shrink: authStateUserData?.zahlungsmethode ? true : undefined,
            }}
          >
            <MenuItem value={"Lastschrift"}>Lastschrift</MenuItem>
            <MenuItem value={"Überweisung"}>Überweisung</MenuItem>
          </TextInput>
        </div>
      </div>
    </>
  );
};

export default AddressDetails;
