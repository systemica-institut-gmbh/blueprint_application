"use client";

import { useContext } from "react";
import Image from "next/image";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import { AuthContext } from "context/auth.context";

/**
 * `LinkAuthenticator` component displays a QR code and TOTP secret for linking
 * an authenticator app. It also provides options to copy the TOTP secret to the clipboard
 * and navigate back or confirm the action.
 *
 * @param {Object} props - The component props.
 * @param {Function} props.handleClose - Function to handle closing the component.
 * @param {Function} props.handleSubmit - Function to handle the submission action.
 * @returns {JSX.Element} The rendered `LinkAuthenticator` component with QR code and TOTP secret.
 */
const LinkAuthenticator: React.FC<{
  handleClose: () => void;
  handleSubmit: () => void;
}> = ({ handleClose, handleSubmit }) => {
  const { dispatch: AuthDispatch, state: AuthState } = useContext(AuthContext) || {
    state: { userData: { email: "" } },
    dispatch: () => { },
  };

  const qrCodeImageUrl = (AuthState?.userData as { qrCodeImageUrl: string })?.qrCodeImageUrl;
  const totpSecret = (AuthState?.userData as { totpSecret: string })?.totpSecret;

  /**
   * Copies the TOTP secret to the clipboard.
   */
  const copyToClipboard = () => {
    if (totpSecret) {
      navigator.clipboard.writeText(totpSecret);
    }
  };

  return (
    <>
      <div className="row w-full">
        <div className="col col-12">
          <label className="interFonts text-xl font-semibold items-center flex text-color0E0E0E">Link an Authenticator</label>
        </div>
        <div className="col col-12 mt-4">
          <label className="interFonts text-base font-medium items-center flex text-color707070">Scan this QR code in authenticator app</label>
        </div>
        <div className="col col-12 w-full flex justify-center">
          <Image width={180} height={180} alt="qrcode" src={qrCodeImageUrl || ""} />
        </div>
        <div className="col col-12 w-full flex items-center justify-center font-semibold">
          <span className="text-sm interFonts">{totpSecret || ""}</span>
          <span className="pl-2 cursor-pointer" onClick={copyToClipboard}>
            <svg aria-label="copy" width="18" height="18" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M21 21H27V5H11V11" stroke={themeColors?.color3C3C3C} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M21 11H5V27H21V11Z" stroke={themeColors?.color3C3C3C} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
        <div className="col col-12 mt-4">
          <label className="interFonts text-sm font-medium items-center flex text-color707070">
            If you are unable to scan the QR code, Please enter this code manually into the app.
          </label>
        </div>
      </div>
      <div className="pt-8 grid grid-cols-12">
        <div className="col-span-6 text-left">
          <ButtonSecondary type="button" text="Zurück" onClick={handleClose} />
        </div>
        <div className="col-span-6 text-right">
          <ButtonPrimary type="button" text="Bestätigen" onClick={handleSubmit} />
        </div>
      </div>
    </>
  );
};

export default LinkAuthenticator;
