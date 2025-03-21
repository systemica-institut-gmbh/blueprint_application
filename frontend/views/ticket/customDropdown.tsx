"use client";

import React from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { themeInputSizes } from "@blueprint/frontend/constants/inputSizes";

const CustomDropdown = ({
  label,
  onClick,
  isJustifyBetween,
  rotate,
  paddingTop,
}: {
  label: string;
  onClick: () => void;
  isJustifyBetween?: boolean;
  rotate: string;
  paddingTop?: string;
}) => {
  return (
    <div
      onClick={onClick}
      className={`flex text-colorD91A32 pb-[11px] ${paddingTop ? paddingTop : "pt-[11px]"
        } font-medium cursor-pointer justify-between space-x-[1px] h-fit items-center pl-[16px] pr-[11px] md:pr-[10px] bg-[#d91a321a] w-full ${themeInputSizes?.InputStyle === 2 ? "rounded-[4px]" : "rounded-none"
        } ${isJustifyBetween ? "md:justify-between" : "md:justify-center"}`}>
      <span style={{ fontFamily: "Inter Tight" }} className="font-medium">
        {label}
      </span>
      <span>
        <ExpandMoreIcon className={`${rotate} w-[20px] h-[20px]`} />
      </span>
    </div>
  );
};

export default CustomDropdown;
