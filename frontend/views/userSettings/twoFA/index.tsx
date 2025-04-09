"use client";

import { useCallback, useContext, useState } from "react";
import { SubmitHandler } from "react-hook-form";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import TotpForm from "./totpForm";
import LinkAuthenticator from "./linkAuthenticator";
import RecoveryCode from "./recoveryCode";
import UpdateAuthenticator from "./updateAuthenticator";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm";
import ModelDialogue from "@blueprint/frontend/components/modelDialogue/modelDialogue";
import { disable2FAService, updateOtpService, validateOtpService } from "@blueprint/frontend/services/auth/authService";
import ButtonDashed from "@blueprint/frontend/components/button/buttonDashed";
import { DeleteIcon, EditIcon } from "@blueprint/frontend/components/icons/icons";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import { AuthContext } from "context/auth.context";

/**
 * `TwoFA` component handles the 2-factor authentication settings for the user.
 * It allows users to add, edit, or delete their 2FA settings and manage recovery codes.
 * It renders different modals based on the user's actions and current state.
 *
 * @returns {JSX.Element} The rendered `TwoFA` component.
 */
const TwoFA = () => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [addEditDelete, setAddEditDelete] = useState<{ add: boolean; edit: boolean; delete: boolean }>({ add: false, edit: false, delete: false });
  const [showQr, setShowQR] = useState<boolean>(false);
  const [showOtpInput, setShowOtpInput] = useState<boolean>(false);
  const [recoveryCodes, setRecoveryCodes] = useState<string[]>([]);
  const [icons, setIcons] = useState({
    edit: false,
    delete: false,
  });

  /**
   * Closes the modal and clears recovery codes.
   */
  const handleClose = () => {
    setOpen(false);
    setShowOtpInput(false);
    setRecoveryCodes([]);
  };

  /**
   * Closes the TOTP input modal and clears recovery codes.
   */
  const handleTotpClose = () => {
    setRecoveryCodes([]);
    setShowOtpInput(false);
  };

  const { dispatch: AuthDispatch, state: AuthState } = useContext(AuthContext) || {
    state: { userData: { email: "" } },
    dispatch: () => { },
  };

  const tfaEnabled = (AuthState?.userData as { tfaEnabled: boolean })?.tfaEnabled;
  const tfaUpdatedAtMain = (AuthState?.userData as { tfaUpdatedAt: Date })?.tfaUpdatedAt;

  const tfaUpdatedAt = new Date(tfaUpdatedAtMain);

  /**
   * Handles form submission for TOTP verification, addition, or deletion.
   * Makes appropriate API calls based on the current action and updates local state accordingly.
   *
   * @param {Object} data - The form data containing the TOTP code.
   * @param {string} data.appCode - The TOTP code entered by the user.
   */
  const onSubmit: SubmitHandler<{ appCode: string }> = useCallback(
    async (data) => {
      try {
        const id = (AuthState?.userData as { _id: string })?._id;
        let response = null; // Initialize response with type
        const finalOtp = data?.appCode; // `appCode` is already a string

        if (addEditDelete.add && showOtpInput) {
          response = await validateOtpService({
            id: id,
            otp: finalOtp,
            isLogin: false,
          });
        } else if (addEditDelete.edit && showOtpInput) {
          response = await updateOtpService({
            id: id,
            otp: finalOtp,
          });
        } else if (addEditDelete.delete) {
          response = await disable2FAService({ id: id, status: false, otp: finalOtp });
        }

        if (response && response.status === 200) {
          // Check if response is not null
          if (addEditDelete.delete) {
            setOpen(false);
          }
          setShowOtpInput(false);
          const responseData = response.data.data;
          setRecoveryCodes(responseData.recoveryCodes);
          localStorage.setItem(`${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-token`, responseData?.token);
          localStorage.setItem(`${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-user-data`, JSON.stringify(responseData));

          AuthDispatch({
            type: "LOGIN",
            payload: {
              isLoggedin: true,
              userData: responseData,
              roleData: responseData.roleId,
            },
          });
        }
      } catch (error) {
        errorResponseApiHandler(error as AxiosError, router);
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    },
    [addEditDelete, showOtpInput, AuthState, AuthDispatch, setOpen, setRecoveryCodes, router] // Add all necessary dependencies
  );

  /**
   * Opens the modal to add 2FA and sets the state accordingly.
   */
  const add2fa = () => {
    setOpen(true);
    setAddEditDelete({ add: true, edit: false, delete: false });
    setShowOtpInput(false);
  };

  return (
    <>
      {!tfaEnabled && <ButtonDashed text="Bitte klicken, um ein neues Element hinzuzufügen." onClick={add2fa} containerClasses="!mt-6 !py-3" />}

      {tfaEnabled && (
        <div className="overflow-x-auto">
          <table className="w-full border-separate" style={{ borderSpacing: "0 15px" }}>
            <tbody>
              <tr className="text-base font-normal text-color707070">
                <td className={`border border-colorD6D8DC px-2 py-2 align-top border-r-0`}>
                  <div className="text-base font-normal ">
                    <p className="text-md text-color3C3C3C font-medium">Authenticator</p>
                    <p className="text-xs text-color707070">
                      Added: {tfaUpdatedAt.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                    </p>
                  </div>
                </td>
                <td className={`border border-colorD6D8DC px-2 py-2 align-center border-l-0`}>
                  <div className="flex items-center">
                    <span title="Setting" className="cursor-pointer flex justify-end w-full mr-1"></span>
                    <span title="Edit" className="cursor-pointer flex justify-end mr-1">
                      <EditIcon
                        color={icons?.edit ? themeColors?.colorD91A32 : themeColors?.color707070}
                        onClick={() => {
                          setOpen(true);
                          setAddEditDelete({ add: false, edit: true, delete: false });
                          setShowQR(false);
                        }}
                        onMouseEnter={() => {
                          setIcons({ edit: true, delete: false });
                        }}
                        onMouseLeave={() => {
                          setIcons({ edit: false, delete: false });
                        }}
                      />
                    </span>
                    <span title={`Löschen`} className={`cursor-pointer flex justify-end`}>
                      <DeleteIcon
                        color={icons?.delete ? themeColors?.colorD91A32 : themeColors?.color707070}
                        onClick={() => {
                          setOpen(true);
                          setAddEditDelete({ add: false, edit: false, delete: true });
                          setShowQR(false);
                        }}
                        onMouseEnter={() => {
                          setIcons({ edit: false, delete: true });
                        }}
                        onMouseLeave={() => {
                          setIcons({ edit: false, delete: false });
                        }}
                      />
                    </span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      <ModelDialogue
        open={open}
        onClose={handleClose}
        title={""}
        showCloseIcon={false}
        sx={{
          position: "absolute" as "absolute",
          width: 400,
          p: [2, 4],
        }}
      >
        <div className="w-full">
          {(addEditDelete.add || ((addEditDelete.edit || addEditDelete.delete) && showQr)) && !showOtpInput && recoveryCodes?.length === 0 && (
            <LinkAuthenticator
              handleClose={handleClose}
              handleSubmit={() => {
                setShowOtpInput(true);
              }}
            />
          )}

          {(addEditDelete.add || addEditDelete.edit || addEditDelete.delete) && showOtpInput && (
            <HookFormProvider onSubmit={onSubmit}>
              <TotpForm handleTotpClose={handleTotpClose} />
            </HookFormProvider>
          )}

          {addEditDelete.edit && recoveryCodes?.length === 0 && !showQr && (
            <UpdateAuthenticator
              handleClose={handleClose}
              handleSubmit={() => {
                setShowQR(true);
              }}
              text="Are you sure want to change authenticator app verification?"
            />
          )}

          {addEditDelete.delete && recoveryCodes?.length === 0 && !showQr && (
            <UpdateAuthenticator
              handleClose={handleClose}
              handleSubmit={() => {
                setShowQR(true);
              }}
              text="Are you sure want to delete authenticator app verification?"
            />
          )}

          {(addEditDelete.add || addEditDelete.edit) && showOtpInput === false && recoveryCodes?.length > 0 && (
            <RecoveryCode recoveryCodes={recoveryCodes} handleClose={handleClose} />
          )}
        </div>
      </ModelDialogue>
    </>
  );
};

export default TwoFA;
