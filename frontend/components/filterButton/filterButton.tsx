import * as React from "react";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import { themeColors } from "../../constants/colorCodes";
import { ChevronIcon } from "@blueprint/frontend/components/icons/icons";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
interface PrimaryDropdownSelectProps {
  label: string;
  value: string | undefined;
  onChange: (event: SelectChangeEvent) => void;
  options: { label: string; value: string | number }[];
  bgColor?: string;
  textColor?: string;
  secondaryButton?: {
    paddingVertical: string;
    paddingLeft: string;
    paddingRight: string;
    fontSize: string;
    iconColor?: string;
  };
}

export default function PrimaryDropdownSelect({
  label,
  value = "",
  onChange,
  options,
  bgColor,
  textColor,
  secondaryButton,
}: PrimaryDropdownSelectProps) {
  return (
    <div>
      <FormControl
        sx={{
          "& .css-1d3z3hw-MuiOutlinedInput-notchedOutline": {
            border: "none",
            borderRadius: 0,
            backgroundColor: bgColor?bgColor:themeColors.colorD91A32,
            opacity: 0.1,
          },
          "& .css-jedpe8-MuiSelect-select-MuiInputBase-input-MuiOutlinedInput-input.MuiSelect-select":
            {
              fontWeight: 500,
              fontFamily: "Inter Tight !important",
              color: textColor ? textColor : themeColors.colorD91A32,
              fontSize: secondaryButton?.fontSize
                ? secondaryButton?.fontSize
                : "16px",
            },
          "& .MuiSelect-select": {
            paddingBottom: secondaryButton
              ? secondaryButton.paddingVertical
              : "14px",
            paddingTop: secondaryButton
              ? secondaryButton.paddingVertical
              : "13px",
            paddingLeft: secondaryButton ? secondaryButton.paddingLeft : "16px !important",
            paddingRight: secondaryButton
              ? secondaryButton.paddingRight
              : "36px !important",
          },
          "& .MuiSvgIcon-root": {
            color: textColor ? textColor : themeColors.colorD91A32,
            marginRight: "3px",
            marginTop: "2px"
          },
          "@media (max-width: 600px)": {
            // Adjust the breakpoint as needed
            width: "100%",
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
                width: "19px",
                height: "19px",
              }}
            />
          )}
          label={label}
        >
          <MenuItem className="hidden" disabled value="">
            {label}
          </MenuItem>
          {options.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  );
}
