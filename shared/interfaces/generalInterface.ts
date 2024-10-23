import * as React from "react";

interface ValidationRules {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
}

export interface TableColumn {
  header: string | JSX.Element;
  key?: string;
  type?: string;
  render?: (item: any) => string | JSX.Element;
  thClassName?: string;
  tdClassName?: string;
  dropdownOptions?: string[];
  onDropdownChange?: (selectedOption: string) => void;
  sortable?: boolean;
  sortOrder?: "ascending" | "descending";
  inputType?: "text" | "number" | "textarea";
  editable?: boolean;
  customInput?: (props: {
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
    onBlur: () => void;
    rowIndex: number;
    colKey: string | undefined;
    item: any;
  }) => JSX.Element;
  hasValidationError?: boolean; // for validation
  validationRules?: ValidationRules; // New validation rules
}
