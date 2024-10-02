import * as React from 'react';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import { themeColors } from "../../constants/colorCodes";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

interface PrimaryDropdownSelectProps {
    label: string;
    value: string | undefined;
    onChange: (event: SelectChangeEvent) => void;
    options: { label: string; value: string | number }[];
    bgColor?: string;
    textColor?: string;
}

export default function PrimaryDropdownSelect({
    label,
    value="",
    onChange,
    options,
    bgColor,
    textColor
}: PrimaryDropdownSelectProps) {
    

    return (
        <div>
            <FormControl 
                sx={{
                    "& .css-1d3z3hw-MuiOutlinedInput-notchedOutline": {
                        border: "none",
                        borderRadius: 0,
                        background: bgColor ? bgColor : themeColors.colorD91A32,
                        opacity: 0.1,
                        
                    },
                    "& .css-jedpe8-MuiSelect-select-MuiInputBase-input-MuiOutlinedInput-input.MuiSelect-select": {
                        fontWeight: 500,
                        fontFamily: "Inter Tight !important",
                        color: themeColors.colorD91A32
                    },
                    "& .MuiSelect-select": {
                        paddingBottom: "14px",
                        paddingTop: "13px",
                        paddingLeft: "16px",
                        paddingRight: "36px !important"
                    },
                    "& .MuiSvgIcon-root": {
                        color: themeColors.colorD91A32,
                        marginRight: "3px"
                    },
                    "@media (max-width: 600px)": { // Adjust the breakpoint as needed
                        width: "100%",
                    },
                }}
                size='small'
            >
                <Select
                    value={value}
                    onChange={onChange}
                    displayEmpty
                    autoWidth
                    IconComponent={ExpandMoreIcon}
                >
                    <MenuItem disabled value="">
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