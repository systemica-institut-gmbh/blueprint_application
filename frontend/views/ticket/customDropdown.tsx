import React from 'react';
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const CustomDropdown = ({
  label,
  onClick,
  isJustifyBetween,
}: {
  label: string;
  onClick: () => void;
  isJustifyBetween?: boolean}) => {
  return (
    <div
      onClick={onClick}
      className={`flex text-colorD91A32 pb-[11px] pt-[12px] font-medium cursor-pointer justify-between space-x-[1px] h-fit items-center pl-[16px] pr-[11px] md:pr-[10px] bg-[#d91a321a] w-full ${
        isJustifyBetween ? "md:justify-between" : "md:justify-center"
      }`}
    >
      <span style={{ fontFamily: "Inter Tight" }} className="font-medium">
        {label}
      </span>
      <span>
        <ExpandMoreIcon />
      </span>
    </div>
  );
};

export default CustomDropdown;