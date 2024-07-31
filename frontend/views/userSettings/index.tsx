import { useFormContext } from "@blueprint/frontend/components/hookForm/hookForm";
import PersonalDetails from "./personalDetails";
import PracticalDetails from "./practicalDetails";
import AddressDetails from "./addressDetails";
import AccountDetails from "./accountDetails";
import { useRouter } from "next/router";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "context/auth.context";
import { UserSettingValues } from "@main/shared/interfaces/userInterface";
import TwoFA from "./twoFA";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";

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

  const handleBack = () => {
    return router.back();
  };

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

    Object.entries(fieldsToUpdate).forEach(([field, value]) => {
      // Ensure that the field name matches the actual field name in the form
      if (field in authStateUserData) {
        setValue(field as keyof typeof authStateUserData, value, {
          shouldValidate: true,
        });
      }
    });

    if (authStateUserData?.zahlungsmethode !== undefined && authStateUserData?.zahlungsmethode !== null) {
      setZahlungsmethode && setZahlungsmethode(authStateUserData.zahlungsmethode ?? null);
    }

    if (authStateUserData?.tfaEnabled !== undefined && authStateUserData?.tfaEnabled !== null) {
      setTfaEnabled && setTfaEnabled(authStateUserData.tfaEnabled ?? false);
    }

    if (authStateUserData?.logo !== undefined && authStateUserData?.logo !== null) {
      if (typeof authStateUserData.logo === "string") {
        const [logoStr] = authStateUserData?.logo?.split(":");
        setLogoName(logoStr);
      }
    }
  }, [authStateUserData, setValue]);

  return (
    <>
      {/* Persönliche Angaben */}
      <PersonalDetails />
      {/* Praxisangaben und Personalisierung */}
      <PracticalDetails logoName={logoName} setLogoName={setLogoName} />
      {/* Rechnungsanschrift */}
      <AddressDetails setZahlungsmethode={setZahlungsmethode} zahlungsmethode={zahlungsmethode} />
      {/* Kontodaten */}
      <AccountDetails />
      {/* 2FA */}
      <TwoFA tfaEnabled={tfaEnabled} setTfaEnabled={setTfaEnabled} />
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
