"use client";

import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";

/**
 * `UpdateAuthenticator` component provides a UI for updating the authenticator settings.
 *
 * @param {Object} props - The component's props.
 * @param {Function} props.handleClose - Function to handle closing the modal.
 * @param {Function} props.handleSubmit - Function to handle the submit action.
 * @param {string} props.text - The text to display in the modal.
 * @returns {JSX.Element} The rendered `UpdateAuthenticator` component.
 */
const UpdateAuthenticator: React.FC<{
  handleClose: () => void;
  handleSubmit: () => void;
  text: string;
}> = ({ handleClose, handleSubmit, text }) => {
  return (
    <>
      <div className="row w-full">
        <div className="col col-12">
          <label className="interFonts text-xl font-semibold items-center flex text-color0E0E0E">{text}</label>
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

export default UpdateAuthenticator;
