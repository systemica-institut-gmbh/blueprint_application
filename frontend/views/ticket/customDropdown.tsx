import React from 'react';
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const CustomDropdown = ({label, onClick}: {label: string, onClick: () => void}) => {
    return (
      <div
        onClick={onClick}
        className="flex text-colorD91A32 font-medium cursor-pointer justify-center space-x-4 h-full items-center px-4 bg-[#d91a321a] w-fit"
      >
        <span>{label}</span>
        <span>
          <ExpandMoreIcon />
        </span>
      </div>
    );
};

export default CustomDropdown;