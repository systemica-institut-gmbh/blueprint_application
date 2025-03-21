"use client";

import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";

/**
 * `RecoveryCode` component displays a list of recovery codes for backup authentication.
 * It also provides a button to confirm and close the component.
 *
 * @param {Object} props - The component props.
 * @param {string[]} props.recoveryCodes - Array of recovery codes to be displayed.
 * @param {Function} props.handleClose - Function to handle closing the component.
 * @returns {JSX.Element} The rendered `RecoveryCode` component with a list of recovery codes.
 */
const RecoveryCode: React.FC<{
  recoveryCodes: string[];
  handleClose: () => void;
}> = ({ recoveryCodes, handleClose }) => {
  return (
    <div className="w-full">
      <div className="col col-12">
        <label className="text-xl font-medium items-center flex text-color0E0E0E">Wiederherstellungscodes für die Backup-Authentifizierung</label>
      </div>
      <div className="col col-12 mt-4">
        <label className="text-base font-medium items-center flex text-color707070">
          Dies ist ein Wiederherstellungscode. Bewahren Sie ihn an einem sicheren Ort auf, um ihn für den Fall zu verwenden, dass die primäre
          Authentifizierungsmethode nicht verfügbar ist oder der Benutzer den Zugriff auf sein primäres Authentifizierungsgerät verliert.
        </label>
      </div>
      <div className="col col-12 mt-4">
        {recoveryCodes?.map((code, i) => (
          <p key={i} className="font-medium text-lg text-color0E0E0E">
            {code}
          </p>
        ))}
      </div>
      <div className="row w-full flex">
        <div className="col col-6 items-end w-full text-right">
          <ButtonPrimary text="Bestätigen" onClick={handleClose} classes="mt-4 w-28 px-5 py-2" />
        </div>
      </div>
    </div>
  );
};

export default RecoveryCode;
