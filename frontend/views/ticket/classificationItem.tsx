"use client";

import React from 'react';
import { themeColors } from "constants/colorCodes";
import { DeleteIcon, PencilIcon } from "@blueprint/frontend/components/icons/icons";

const ClassificationItem = ({
  handleEdit,
  handleDelete,
  classificationTitle,
}: {
  handleEdit: () => void;
  handleDelete: () => void;
  classificationTitle: string | undefined;
}) => {
  return (
    <div className="flex items-center space-x-2">
      <span className="text-color707070" onClick={handleEdit}>{classificationTitle || "N/A"}</span>
      <span className="cursor-pointer">
        <PencilIcon
          color={themeColors.colorD91A32}
          className="w-[14px] h-[14px]"
          cursor="pointer"
          onClick={handleEdit}
        />
      </span>
      <span className="cursor-pointer">
        <DeleteIcon color={themeColors.colorD91A32} className="w-[14px]" cursor="pointer" onClick={handleDelete} />
      </span>
    </div>
  );
};

export default ClassificationItem;