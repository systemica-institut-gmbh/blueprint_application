import { useFormContext } from "@blueprint/frontend/components/hookForm/hookForm";
import PersonalDetails from "./personalDetails";
import PracticalDetails from "./practicalDetails";
import AddressDetails from "./addressDetails";
import { useRouter } from "next/router";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "context/auth.context";
import { UserSettingValues } from "@blueprint/shared/interfaces/userInterface";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";

/**
 * `KontakDatenForm` component renders a form for updating user contact information and settings.
 * It includes sections for personal details, practical details, address details,
 * and provides options for updating payment method and logo.
 *
 * @param {Object} props - The component props.
 * @param {string} props.zahlungsmethode - The current payment method.
 * @param {React.Dispatch<React.SetStateAction<string>>} props.setZahlungsmethode - Function to update the payment method state.
 * @returns {JSX.Element} The rendered `KontakDatenForm` component with sections for updating user settings.
 */
const KontakDatenForm: React.FC<{
  zahlungsmethode: string;
  setZahlungsmethode: React.Dispatch<React.SetStateAction<string>>;
  creatorDetails?: UserSettingValues | null;
}> = ({ zahlungsmethode, setZahlungsmethode,creatorDetails }) => {
  const router = useRouter();
  const [logoName, setLogoName] = useState<string>("");
  const [tfaEnabled, setTfaEnabled] = useState<boolean>(false);

  const { setValue } = useFormContext();

  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: { email: "" } },
  };

  const userData = creatorDetails ? creatorDetails : AuthState?.userData as UserSettingValues;

  console.log({userData})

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
      titel: userData.titel,
      vorname: userData.vorname,
      nachname: userData.nachname,
      telefonnummer: userData.telefonnummer,
      website: userData.website,
      berufsbezeichnung: userData.berufsbezeichnung,
      praxistitel: userData.praxistitel,
      praxisbezeichnung: userData.praxisbezeichnung,
      strasse_und_hausnummer: userData.strasse_und_hausnummer,
      plz: userData.plz,
      ort: userData.ort,
      land: userData.land,
      zahlungsmethode: userData.zahlungsmethode,
      email: userData.email,
      tfaEnabled: userData.tfaEnabled,
      primärfarbe:
        userData?.primärfarbe && userData?.primärfarbe.startsWith("#")
          ? userData?.primärfarbe.substring(1)
          : userData.primärfarbe,
    };

    // Update form fields with user settings
    Object.entries(fieldsToUpdate).forEach(([field, value]) => {
      if (field in userData) {
        setValue(field as keyof typeof userData, value, {
          shouldValidate: true,
        });
      }
    });

    // Update payment method state
    if (userData?.zahlungsmethode !== undefined && userData?.zahlungsmethode !== null) {
      setZahlungsmethode && setZahlungsmethode(userData.zahlungsmethode ?? "");
    }

    // Update 2FA state
    if (userData?.tfaEnabled !== undefined && userData?.tfaEnabled !== null) {
      setTfaEnabled && setTfaEnabled(userData.tfaEnabled ?? false);
    }

    // Update logo name if available
    if (userData?.logo !== undefined && userData?.logo !== null) {
      if (typeof userData.logo === "string") {
        const [logoStr] = userData?.logo?.split(":");
        setLogoName(logoStr);
      }
    }
  }, [userData, setValue]);

  return (
    <>
      {/* Personal Details Section */}
      <PersonalDetails />

      {/* Practical Details and Personalization Section */}
      <PracticalDetails logoName={logoName} setLogoName={setLogoName} />

      {/* Address Details Section */}
      <AddressDetails setZahlungsmethode={setZahlungsmethode} zahlungsmethode={zahlungsmethode} />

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

export default KontakDatenForm;
