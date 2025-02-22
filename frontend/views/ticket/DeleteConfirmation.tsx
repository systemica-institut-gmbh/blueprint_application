"use client";

import React from 'react';
import ButtonPrimary from '@blueprint/frontend/components/button/buttonPrimary';
import ButtonSecondary from '@blueprint/frontend/components/button/buttonSecondary';
import ModelDialogue from "@blueprint/frontend/components/modelDialogue/modelDialogue";

const DeleteConfirmation = ({
  agreeModel,
  closeModel,
  label
}: {
  agreeModel: () => void;
  closeModel: () => void;
  label: string
}) => {
  return (
    <ModelDialogue
      open={true}
      title=""
      onClose={closeModel}
      sx={{
        position: "absolute" as "absolute",
        px: { md: 4 },
        py: { md: 4 },
        width: "90%",
        maxWidth: "46rem",
      }}
    >
      <div className="p-4 my-2 sm:p-0 sm:my-0">
        <div className={`interFonts text-color707070 text-base font-normal`}>
          Bitte überprüfen Sie Ihre Aktion. Die von Ihnen beabsichtigte Aktion kann nicht rückgängig gemacht werden.
        </div>
        <div className="pt-6 sm:pt-4">
          <ButtonSecondary type="button" text="Abbrechen" onClick={closeModel} />
          <ButtonPrimary type="button" text="Bestätigen" onClick={agreeModel} classes="ml-6" />
        </div>
      </div>
    </ModelDialogue>
  );
};

export default DeleteConfirmation;