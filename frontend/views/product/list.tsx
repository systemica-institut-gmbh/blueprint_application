import TextInput from "@blueprint/frontend/components/textInput/textInput";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import FilterButtonMultiSelect from "components/filterButtonMultiSelect/filterButtonMultiSelect";
import { themeColors } from "constants/colorCodes";
import { productStatusDropdownData } from "constants/filterData";
import { useState } from "react";

export default function ProductList() {
  const [filter, setFilter] = useState({
    search: "",
    status: [true, false],
  });

  // handle filter change
  const handleFilterChange = (name: string, value: string) => {
    setFilter((prev) => ({ ...prev, [name]: value }));
  };
  return (
    <>
      <Breadcrumbs breadcrumbs={[{ href: "products", text: "Products" }]} />
      <div className="flex items-center justify-between">
        <p
          className={`font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts`}
        >
          All Products
        </p>
        <div className="flex items-center space-x-4">
          <TextInput
            type="text"
            label="Search"
            name="search"
            value={filter.search}
            onChange={({ target: { name, value } }) =>
              handleFilterChange(name, value)
            }
          />
        </div>
      </div>
      <div className="flex mt-10 flex-wrap gap-4">
        <div className="min-w-full md:min-w-[98px]">
          <FilterButtonMultiSelect
            filterDropdownMulti
            filterDropdownMultiDesignProps={{
              backgroundColor: "rgba(217, 26, 50, 0.1)",
              textColor: themeColors.colorD91A32,
            }}
            sx={{
              "& .MuiOutlinedInput-notchedOutline": {
                border: "none !important", // Remove the border
              },
            }}
            label="Status"
            value={filter.status} // Ensure value is an array
            onChange={(e) => {
              const { value } = e.target;
            }}
            options={filter.status.map((item) => ({
              label: item ? "Active" : "Inactive",
              value: item,
            }))}
          />
        </div>
      </div>
    </>
  );
}
