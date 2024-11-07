import { FC } from "react";
import { TextFieldProps } from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import { UseFormRegisterReturn } from "react-hook-form";
import { themeColors } from "../../constants/colorCodes";
import { themeInputSizes } from "../../constants/inputSizes";
import { Checkbox, FormControl, ListItemText, OutlinedInput, Select } from "@mui/material";
import { SelectChangeEvent } from "@mui/material/Select";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

/**
 * Option type for dropdown options.
 */
type Option = {
  value: any; // Option value
  label: string; // Option label displayed in the dropdown
};

/**
 * Props for DropdownMultiSelect component.
 */
type Props = Omit<TextFieldProps, "onChange"> & {
  label: string | React.ReactNode; // Label for the dropdown
  register?: UseFormRegisterReturn; // react-hook-form register function
  sx?: object; // Additional styles for TextField component
  errorMessage?: string; // Error message to display if there's an error
  options: Option[]; // Array of options for the dropdown
  value: any; // Value for the select input
  onChange: (event: SelectChangeEvent<any>) => void; // Correct event type for MUI Select component
  filterDropdownMulti?: boolean;
  filterDropdownMultiDesignProps?: {
    backgroundColor: string;
    textColor: string;
  };
};

/**
 * DropdownMultiSelect component renders a dropdown/select input with options supporting multiple selections via checkboxes.
 *
 * @param {Props} props - Component props.
 * @returns {JSX.Element} Dropdown component with multiple selection capability.
 */
const FilterButtonMultiSelect: FC<Props> = ({
  label,
  register,
  sx,
  errorMessage,
  options,
  value = [],
  onChange,
  filterDropdownMulti,
  filterDropdownMultiDesignProps,
}) => {
  return (
    <>
      <FormControl
        sx={{
          "& .MuiFormLabel-root": {
            paddingLeft: filterDropdownMulti ? "4px" : "0px",
          },
        }}
        fullWidth
      >
        <Select
          className={`!w-full !interFonts ${
            themeInputSizes?.InputStyle === 2 ? `!rounded-[4px]` : "!rounded-none !rounded-t-none"
          } ${
            filterDropdownMulti
              ? "secondaryDropdownMultiSelect"
              : `${themeInputSizes?.InputStyle === 1 ? "!bg-FilledInputBgColor" : "!bg-none"}`
          }`}
          labelId="demo-multiple-checkbox-label"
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
          multiple
          displayEmpty
          input={<OutlinedInput />}
          renderValue={(selected) => {
              return <span>{label}</span>;
          }}
          inputProps={{ "aria-label": "Without label" }}
          IconComponent={(props) => (filterDropdownMulti ? <ExpandMoreIcon {...props} /> : undefined)}
          value={value}
          variant={themeInputSizes.InputStyle === 2 || filterDropdownMulti ? "outlined" : "filled"}
          // renderValue={(selected) => (selected as string[]).join(", ")}
          {...register}
          sx={{
            fontFamily: "Inter Tight !important",
            color: filterDropdownMulti
              ? `${filterDropdownMultiDesignProps?.textColor} !important`
              : `${themeColors.FilledInputInputLabelColor} !important`,
            ...(!filterDropdownMulti && {
              "& .MuiSelect-select": {
                paddingTop: "22px",
                fontFamily: "Inter Tight !important",
                paddingBottom: themeInputSizes.InputStyle === 1 ? "2px" : "11px",
                borderBottom:
                  themeInputSizes.InputStyle === 1 &&
                  `1px solid ${themeColors.FilledInputBorderBottomColor} !important`,
              },
              "& .MuiSelect-root::before": {
                borderBottom:
                  themeInputSizes.InputStyle === 1 &&
                  `2px solid ${themeColors.FilledInputBorderBottomColor} !important`,
              },
              "& .MuiSelect-root::after": {
                borderBottom:
                  themeInputSizes.InputStyle === 1 &&
                  `2px solid ${themeColors.FilledInputBorderBottomColor} !important`,
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: themeInputSizes.InputStyle === 2 && themeColors.FilledInputBorderBottomColor,
              },
            }),
            ...(filterDropdownMulti && {
              "& .MuiSelect-select": {
                paddingTop: "11px",
                paddingBottom: "12px",
                fontFamily: "Inter Tight !important",
                fontWeight: "500 !important",
                paddingLeft: "16px",
                marginRight: "7px",
              },
              "& .MuiOutlinedInput-root": {
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  border: `2px solid ${themeColors.FilledInputBorderBottomColor}`,
                },
              },
              "& .MuiSvgIcon-root": {
                marginRight: "5px",
                color: `${filterDropdownMultiDesignProps?.textColor} !important`,
                width: "20px",
                height: "20px",
                marginTop: "3px",
              },
            }),
            ...sx, // Apply additional styles passed via props
          }}
          onChange={onChange}
        >
          {options.map((option) => (
            <MenuItem
              key={option.label}
              value={option.value}
              sx={{
                "&.Mui-selected": {
                  backgroundColor: `${themeColors.FilledInputBgColor} !important`,
                  "&:hover": {
                    backgroundColor: `${themeColors.FilledInputBgColor} !important`,
                  },
                },
              }}
            >
              <Checkbox
                checked={value.indexOf(option.value) > -1}
                sx={{
                  "&.Mui-checked": { color: themeColors.colorD91A32 },
                }}
              />
              <span style={{fontFamily: "Inter Tight !important"}}>
              <ListItemText primary={option.label} primaryTypographyProps={{fontFamily: "Inter Tight !important"}}/>
              </span>
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      {/* Display error message if present */}
      {errorMessage && <p className="validationErr text-sm text-colorD91A32">{errorMessage}</p>}
    </>
  );
};

export default FilterButtonMultiSelect;
