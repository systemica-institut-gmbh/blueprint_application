"use client";

import * as React from "react";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { themeInputSizes } from "constants/inputSizes";
import { themeColors } from "constants/colorCodes";
interface PrimaryDropdownSelectProps {
  label: string;
  value: string | undefined;
  onChange: (event: SelectChangeEvent) => void;
  options: { label: string; value: string | number }[];
  bgColor?: string;
  textColor?: string;
  filterButtonDesignProps?: {
    paddingVertical?: string;
    paddingLeft?: string;
    paddingRight?: string;
    fontSize?: string;
    iconColor?: string;
    svgMarginRight?: string;
  };
}

export default function PrimaryDropdownSelect({
  label,
  value = "",
  onChange,
  options,
  bgColor,
  textColor,
  filterButtonDesignProps,
}: PrimaryDropdownSelectProps) {
  return (
    <FormControl
      sx={{
        "& .MuiOutlinedInput-notchedOutline": {
          border: themeInputSizes.InputStyle === 2 ? "1px !important" : "none !important",
          borderRadius: themeInputSizes.InputStyle === 2 ? "4px !important" : "none !important",
          opacity: 0.1,
        },
        "& .Mui-focused .MuiOutlinedInput-notchedOutline": {
          border: themeInputSizes.InputStyle === 2 ? "1px" : "none",
          borderRadius: themeInputSizes.InputStyle === 2 ? "4px" : 0,
        },
        "& .MuiSelect-select": {
          paddingBottom: filterButtonDesignProps?.paddingVertical ? filterButtonDesignProps.paddingVertical : "14px",
          paddingTop: filterButtonDesignProps ? filterButtonDesignProps.paddingVertical : "14px",
          paddingLeft: filterButtonDesignProps ? filterButtonDesignProps.paddingLeft : "16px !important",
          paddingRight: filterButtonDesignProps ? filterButtonDesignProps.paddingRight : "36px !important",
          background: bgColor ? bgColor : "#d91a321a",
          fontWeight: 500,
          fontFamily: "Inter Tight !important",
          color: textColor ? textColor : themeColors.colorD91A32,
          fontSize: filterButtonDesignProps?.fontSize ? filterButtonDesignProps?.fontSize : "16px",
          borderRadius: themeInputSizes.InputStyle === 2 ? "4px" : "unset",
        },
        "& .MuiSvgIcon-root": {
          color: textColor ? textColor : themeColors.colorD91A32,
          marginRight: filterButtonDesignProps?.fontSize ? filterButtonDesignProps?.svgMarginRight : "3px",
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
        MenuProps={{
          anchorOrigin: {
            vertical: "bottom",
            horizontal: "left",
          },
          transformOrigin: {
            vertical: "top",
            horizontal: "left",
          },
          PaperProps: {
            sx: {
              borderRadius: themeInputSizes.InputStyle === 2 ? "4px" : "0px !important",
            },
          },
        }}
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
          return selected;
        }}
        label={label}
      >
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value} sx={{
            fontFamily: "Inter Tight !important",
          }}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
