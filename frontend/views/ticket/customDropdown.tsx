import React from 'react';
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const CustomDropdown = ({label, onClick}: {label: string, onClick: () => void}) => {
    return (
      <div
        onClick={onClick}
        className="flex text-colorD91A32 pb-[11px] pt-[12px] font-medium cursor-pointer justify-between md:justify-center space-x-[1px] h-fit items-center pl-[14px] pr-[7px] md:pr-[6px] bg-[#d91a321a] w-full"
      >
        <span>{label}</span>
        <span>
          <ExpandMoreIcon />
        </span>
      </div>
    );
};

export default CustomDropdown;