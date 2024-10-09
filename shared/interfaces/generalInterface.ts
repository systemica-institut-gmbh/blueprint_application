export interface TableColumn {
  header: string;
  key?: string;
  render?: (item: any) => JSX.Element;
  thClassName?: string;
  tdClassName?: string;
  dropdownOptions?: string[];
  onDropdownChange?: (selectedOption: string) => void;
  sortable?: boolean;
  sortOrder?: "ascending" | "descending";
  editable?: boolean;
  customInput?: (props: {
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
    onBlur: () => void;
    rowIndex: number;
    colKey: string | undefined;
    item: any;
  }) => JSX.Element;
}
