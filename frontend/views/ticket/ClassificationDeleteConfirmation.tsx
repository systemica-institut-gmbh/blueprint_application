import ButtonPrimary from '@blueprint/frontend/components/button/buttonPrimary';
import ButtonSecondary from '@blueprint/frontend/components/button/buttonSecondary';
import React from 'react';

const ClassificationDeleteConfirmation = ({
  agreeModel,
  closeModel,
}: {
  agreeModel: () => void;
  closeModel: () => void;
}) => {
  return (
    <div className="border-b pb-2 my-2">
      <div className={`interFonts text-color0E0E0E text-sm font-bold mb-1`}>Are you sure?</div>
      <div className={`interFonts text-color707070 text-xs font-normal`}>
        Are you sure you want to delete this classification?
      </div>
      <div className="pt-2 flex flex-wrap gap-x-3">
        <ButtonSecondary type="button" classes="text-xs !px-2 !py-1 !h-[24px]" text="Cancel" onClick={closeModel} />
        <ButtonPrimary type="button" classes="text-xs !px-2 !py-1 !h-[24px]" text="Delete" onClick={agreeModel} />
      </div>
    </div>
  );
};

export default ClassificationDeleteConfirmation;