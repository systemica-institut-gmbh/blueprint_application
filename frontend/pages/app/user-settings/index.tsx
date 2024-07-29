import { useRouter } from "next/router";
import { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { AxiosError } from "axios";
import PersonalDetails from "./details/personalDetails";
import AddressDetails from "./details/addressDetails";
import AccountDetails from "./details/accountDetails";
import PracticalDetails from "./details/practicalDetails";
import TwoFA from "./details/2fa";
import { AuthContext } from "context/auth.context";
import { UserSettingValues } from "@main/shared/interfaces/userInterface";
import fileToBase64 from "@main/shared/utils/fileToBase64";
import axiosInstance from "utils/axiosInstance";
import { errorResponseApiHandler } from "utils/errorResponseApiHandler";
import PrivateRoute from "components/privateRoute/privateRoute";
import { AdminLayout } from "components/layout/layout";
import Button from "@blueprint/frontend/components/button/button";
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm";
import { useFormContext } from "@blueprint/frontend/components/hookForm/hookForm";
import Toast from "@blueprint/frontend/components/toast/toast";

const UserSettings = () => {
  const router = useRouter();
  const [zahlungsmethode, setZahlungsmethode] = useState<string>("");
  const { state: AuthState, dispatch: AuthDispatch } = useContext(AuthContext) || {
    state: { userData: { email: "" } },
    dispatch: () => {},
  };
  const authStateUserData = AuthState?.userData as UserSettingValues;

  const onSubmit = async (data: UserSettingValues) => {
    try {
      let base64MetaPicture: File[] | null | undefined | string = authStateUserData?.logo;
      if (typeof data?.logo === "object" && data?.logo !== null) {
        base64MetaPicture = await fileToBase64(data?.logo && data?.logo[0]);
      }
      data.logo = base64MetaPicture;
      data._id = authStateUserData?._id;
      data.zahlungsmethode = zahlungsmethode;
      data.primärfarbe = data.primärfarbe ? `#${data.primärfarbe}` : null;
      delete data?.confirmPassword;
      delete data?.tfaEnabled;
      let response = await axiosInstance.post("/user/updateUserDetails", data);
      if (response?.status === 200) {
        let responseData = response?.data?.data;
        toast.custom(<Toast message={response?.data?.message} />);

        localStorage.setItem(`${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-user-data`, JSON.stringify(responseData));

        AuthDispatch({
          type: "LOGIN",
          payload: {
            isLoggedin: true,
            userData: responseData,
            roleData: responseData?.roleId,
          },
        });
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    }
  };

  return (
    <PrivateRoute allowedRoles={[1, 2, 3]} /* Super user, Admin and User can access */>
      <AdminLayout>
        <div className="flex justify-between items-center xs:mb-4 sm:mb-7">
          <p className={`font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts w-full`}>Kontoeinstellungen</p>
        </div>
        <HookFormProvider onSubmit={onSubmit}>
          <UserSettingsForm zahlungsmethode={zahlungsmethode} setZahlungsmethode={setZahlungsmethode} />
        </HookFormProvider>
      </AdminLayout>
    </PrivateRoute>
  );
};

const UserSettingsForm: React.FC<{
  zahlungsmethode: string;
  setZahlungsmethode: React.Dispatch<React.SetStateAction<string>>;
}> = ({ zahlungsmethode, setZahlungsmethode }) => {
  const router = useRouter();
  const [logoName, setLogoName] = useState<string>("");

  const [tfaEnabled, setTfaEnabled] = useState<boolean>(false);

  const { setValue } = useFormContext();

  const handleBack = () => {
    return router.back();
  };

  const { state: AuthState, dispatch: AuthDispatch } = useContext(AuthContext) || {
    state: { userData: { email: "" } },
    dispatch: () => {},
  };

  const authStateUserData = AuthState?.userData as UserSettingValues;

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
          <Button type="button" text="Zurück" color="secondary" onClick={handleBack} />
        </div>
        <div className="col-span-6 text-right">
          <Button type="submit" text="Bestätigen" />
        </div>
      </div>
    </>
  );
};

export default UserSettings;
