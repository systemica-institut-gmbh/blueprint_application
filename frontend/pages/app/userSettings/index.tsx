import { useRouter } from "next/router";
import { useContext, useState } from "react";
import toast from "react-hot-toast";
import { AxiosError } from "axios";
import { AuthContext } from "context/auth.context";
import { UserSettingValues } from "@shared/interfaces/userInterface";
import fileToBase64 from "@main/shared/utils/fileToBase64";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import PrivateRoute from "components/privateRoute/privateRoute";
import { AdminLayout } from "components/layout/layout";
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm";
import Toast from "@blueprint/frontend/components/toast/toast";
import UserSettingsForm from "views/userSettings";
import { updateUserDetailsService } from "@blueprint/frontend/services/user/userService";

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
      let response = await updateUserDetailsService(data);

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

export default UserSettings;
