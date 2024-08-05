import { useFormContext } from "@blueprint/frontend/components/hookForm/hookForm";
import PersonalDetails from "./personalDetails";
import PracticalDetails from "./practicalDetails";
import AddressDetails from "./addressDetails";
import AccountDetails from "./accountDetails";
import { useRouter } from "next/router";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "context/auth.context";
import { UserSettingValues } from "@blueprint/shared/interfaces/userInterface";
import TwoFA from "./twoFA";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";

/**
 * The UserSettingsForm component renders a form for updating user settings.
 * It includes sections for personal details, practical details, address details,
 * account details, and two-factor authentication settings.
 *
 * @param {Object} props - The component props.
 * @param {string} props.zahlungsmethode - The current payment method.
 * @param {React.Dispatch<React.SetStateAction<string>>} props.setZahlungsmethode - Function to update the payment method state.
 * @returns {JSX.Element} The rendered UserSettingsForm component.
 */
const UserSettingsForm: React.FC<{
  zahlungsmethode: string;
  setZahlungsmethode: React.Dispatch<React.SetStateAction<string>>;
}> = ({ zahlungsmethode, setZahlungsmethode }) => {
  const router = useRouter();
  const [logoName, setLogoName] = useState<string>("");
  const [tfaEnabled, setTfaEnabled] = useState<boolean>(false);

  const { setValue } = useFormContext();

  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: { email: "" } },
  };

  const authStateUserData = AuthState?.userData as UserSettingValues;

  /**
   * Navigates back to the previous page.
   */
  const handleBack = () => {
    router.back();
  };

  /**
   * Initializes form values and component state based on the current user settings.
   * This includes updating form fields and state values for logo, payment method, and 2FA.
   */
  useEffect(() => {
    const fieldsToUpdate = {
      titel: authStateUserData.titel,
      vorname: authStateUserData.vorname,
      nachname: authStateUserData.nachname,
      telefonnummer: authStateUserData.telefonnummer,
      website: authStateUserData.website,
      berufsbezeichnung: authStateUserData.berufsbezeichnung,
      praxistitel: authStateUserData.praxistitel,
      praxisbezeichnung: authStateUserData.praxisbezeichnung,
      strasse_und_hausnummer: authStateUserData.strasse_und_hausnummer,
      plz: authStateUserData.plz,
      ort: authStateUserData.ort,
      land: authStateUserData.land,
      zahlungsmethode: authStateUserData.zahlungsmethode,
      email: authStateUserData.email,
      tfaEnabled: authStateUserData.tfaEnabled,
      primärfarbe:
        authStateUserData?.primärfarbe && authStateUserData?.primärfarbe.startsWith("#")
          ? authStateUserData?.primärfarbe.substring(1)
          : authStateUserData.primärfarbe,
    };

    // Update form fields with user settings
    Object.entries(fieldsToUpdate).forEach(([field, value]) => {
      if (field in authStateUserData) {
        setValue(field as keyof typeof authStateUserData, value, {
          shouldValidate: true,
        });
      }
    });

    // Update payment method state
    if (authStateUserData?.zahlungsmethode !== undefined && authStateUserData?.zahlungsmethode !== null) {
      setZahlungsmethode && setZahlungsmethode(authStateUserData.zahlungsmethode ?? "");
    }

    // Update 2FA state
    if (authStateUserData?.tfaEnabled !== undefined && authStateUserData?.tfaEnabled !== null) {
      setTfaEnabled && setTfaEnabled(authStateUserData.tfaEnabled ?? false);
    }

    // Update logo name if available
    if (authStateUserData?.logo !== undefined && authStateUserData?.logo !== null) {
      if (typeof authStateUserData.logo === "string") {
        const [logoStr] = authStateUserData?.logo?.split(":");
        setLogoName(logoStr);
      }
    }
  }, [authStateUserData, setValue]);

  return (
    <>
      {/* Personal Details Section */}
      <PersonalDetails />

      {/* Practical Details and Personalization Section */}
      <PracticalDetails logoName={logoName} setLogoName={setLogoName} />

      {/* Address Details Section */}
      <AddressDetails setZahlungsmethode={setZahlungsmethode} zahlungsmethode={zahlungsmethode} />

      {/* Account Details Section */}
      <AccountDetails />

      {/* Two-Factor Authentication Section */}
      <TwoFA tfaEnabled={tfaEnabled} setTfaEnabled={setTfaEnabled} />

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

export default UserSettingsForm;
