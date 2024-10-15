import * as React from "react";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import { themeColors } from "../../constants/colorCodes";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { themeInputSizes } from "constants/inputSizes";
interface PrimaryDropdownSelectProps {
  label: string;
  value: string | undefined;
  onChange: (event: SelectChangeEvent) => void;
  options: { label: string; value: string | number }[];
  bgColor?: string;
  textColor?: string;
  secondaryButton?: {
    paddingVertical?: string;
    paddingLeft?: string;
    paddingRight?: string;
    fontSize?: string;
    iconColor?: string;
  };
}

export default function PrimaryDropdownSelect({ label, value = "", onChange, options, bgColor, textColor, secondaryButton }: PrimaryDropdownSelectProps) {
  return (
    <FormControl
      sx={{
        "& .MuiOutlinedInput-notchedOutline": {
          border: themeInputSizes.InputStyle === 2 ? "1px" : 0,
          borderRadius: themeInputSizes.InputStyle === 2 ? "4px" : 0,
          opacity: 0.1,
        },
        "& .Mui-focused .MuiOutlinedInput-notchedOutline": {
          border: themeInputSizes.InputStyle === 2 ? "1px" : "none",
          borderRadius: themeInputSizes.InputStyle === 2 ? "4px" : 0,
        },
        "& .MuiSelect-select": {
          paddingBottom: secondaryButton?.paddingVertical ? secondaryButton.paddingVertical : "14px",
          paddingTop: secondaryButton ? secondaryButton.paddingVertical : "14px",
          paddingLeft: secondaryButton ? secondaryButton.paddingLeft : "16px !important",
          paddingRight: secondaryButton ? secondaryButton.paddingRight : "36px !important",
          background: bgColor ? bgColor : "#d91a321a",
          fontWeight: 500,
          fontFamily: "Inter Tight !important",
          color: textColor ? textColor : themeColors.colorD91A32,
          fontSize: secondaryButton?.fontSize ? secondaryButton?.fontSize : "16px",
          borderRadius: themeInputSizes.InputStyle === 2 ? "4px" : "unset",
        },
        "& .MuiSvgIcon-root": {
          color: textColor ? textColor : themeColors.colorD91A32,
          marginRight: "3px",
          marginTop: "2px",
        },
        "@media (max-width: 600px)": {
          width: "100%",
        },
        "& .MuiOutlinedInput-input.MuiSelect-select": {
          borderRadius: themeInputSizes.InputStyle === 2 ? "4px" : "unset",
        },
        "& .MuiOutlinedInput-root": {
          borderRadius: themeInputSizes.InputStyle === 2 ? "4px" : 0,
        },
      }}
      size="small"
    >
      <Select
        value={value}
        onChange={onChange}
        displayEmpty
        autoWidth
        IconComponent={(props) => (
          <ExpandMoreIcon
            {...props}
            sx={{
              width: "20px",
              height: "20px",
            }}
          />
        )}
        renderValue={(selected) => {
          if (selected.length === 0) {
            return <span>{label}</span>;
          }
          return selected
        }}
        label={label}
      >
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
