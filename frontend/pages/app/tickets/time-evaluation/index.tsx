import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";
import { useCallback, useContext, useEffect, useState, useRef } from "react";
import { themeColors } from "constants/colorCodes";
import * as XLSX from "xlsx";
import {
  getTicketCategories,
  getAllIdPropertyValues,
} from "services/ticket/ticketService";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { AxiosError } from "axios";
import DateRangePicker from "@blueprint/frontend/components/datePicker/dateRangePicker";
import CustomDropdown from "views/ticket/customDropdown";
import OutsideClickHandler from "components/outsideClickHandler/outsideClickHandler";
import { getAllUserAndAnonUsers } from "services/user/userService";
import { AuthContext } from "context/auth.context";
import Chip from "@blueprint/frontend/components/chip/chip";
import CustomAutoComplete from "@blueprint/frontend/components/customAutoComplete/customAutoComplete";
import PrimaryDropdownSelect from "components/filterButton/filterButton";
import { getTicketIdProperties} from "services/ticket/ticketService";
import { TicketProperty } from "@shared/interfaces/ticketInterface";
import RadioButtonGroup from '@blueprint/frontend/components/radioGroup/radioGroup';
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { DownloadIcon, DownloadIconWithoutSideBorder } from "@blueprint/frontend/components/icons/icons";
function formatDateRange(dates: string[], labelName: string): string {
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    const year = String(date.getFullYear()).slice(2); // Get last two digits of the year
    return `${day}.${month}.${year}`;
  };

  const startDate = formatDate(dates[0]);
  const endDate = formatDate(dates[1]);

  return `${labelName} zwischen ${startDate} - ${endDate}`;
}

const TimeEvaluation = () => {
  const [duration, setDuration] = useState<string>("");
  const [customDuration, setCustomDuration] = useState<string | number>("");
  const [showOptions, setShowOptions] = useState(false);
  const Radioref = useRef<HTMLDivElement>(null);
  const DropdownRef = useRef<HTMLDivElement>(null);
  const durationRanges = [
    { label: "<1h", value: "less_than_1h" },
    { label: ">1h", value: "more_than_1h" },
    { label: "Individuell", value: "custom" },
  ];

  // Function to handle duration change
  const handleDurationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedValue = e.target.value;

    // Only proceed if a valid selection is made
    if (!selectedValue) return;

    const deletedPreviousData = filterOptions.filter(
      (item) => !item.includes("Dauer")
    );

    // Handle if the selected value is not custom
    if (selectedValue !== "custom") {
      setDuration(selectedValue);
      setShowOptions(false); // Hide options after selecting a value

      // Set filter options with the selected duration value
      setFilterOptions([
        ...deletedPreviousData,
        `Dauer: ${selectedValue === "less_than_1h" ? "<1h" : ">1h"}`,
      ]);
    } else {
      // If "custom" is selected, handle the custom input scenario
      setDuration("custom");
    }
  };

  // Handle custom input duration
  const handleCustomDurationChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = event.target.value;

    if (!inputValue) return; // Only proceed if input is not empty

    setCustomDuration(inputValue); // Temporarily set the custom value

    const deletedPreviousData = filterOptions.filter(
      (item) => !item.includes("Dauer")
    );

    // When the user clicks outside or confirms, we update the filter options
    setFilterOptions([
      ...deletedPreviousData,
      `Dauer: ${inputValue}h`,
    ]);
  };

  const toggleOptions = () => {
    setShowOptions((prevState) => !prevState);
  };
  const handleClickOutsideDauer = (event: MouseEvent) => {
    if (
      Radioref.current &&
      !Radioref.current.contains(event.target as Node)
    ) {
      setShowOptions(false); // Close the options when clicking outside
    }
  };
  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutsideDauer);
    return () => {
      document.removeEventListener("mousedown", handleClickOutsideDauer);
    };
  }, [handleClickOutsideDauer]);
  const [categories, setCategories] = useState<
    { label: string; value: string }[]
  >([]);
  const [page, setPage] = useState({ pagenum: 1, total: 0 });
  const [categoryValue, setCategoryValue] = useState("");
  const [searchByDate, setSearchByDate] = useState<string[]>([]);
  const [openPersonSelect, setOpenPersonSelect] = useState(false);
  const [searchPerson, setSearchPerson] = useState("");
  const [userAndAnonUsers, setUserAndAnonUsers] = useState<
    { label: string; value: string, userDetails: any }[]
  >([]);
  const [searchQueryPerson, setSearchQueryPerson] = useState<string>("");
  const [ids, setIds] = useState<string[]>([]);
  const [ticketProperties, setTicketProperties] = useState<TicketProperty[]>([]);
  const [filterOptions, setFilterOptions] = useState<string[]>([]);
  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: null, roleData: null }, // Initialize roleData with null
  };
  const jsonData = [
    { name: "John Doe", age: 30, email: "john@example.com" },
    { name: "Jane Smith", age: 25, email: "jane@example.com" },
  ];
  function handleDownload() {
    const worksheet = XLSX.utils.json_to_sheet(jsonData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Data");
    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "data.xlsx"); // Specify the file name
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  const fetchCategoryData = useCallback(async (pagenum: number = 1) => {
    try {
      const response = await getTicketCategories(
        pagenum,
        process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
        ""
      );
      const responseData = response?.data?.data;

      if (response?.status === 200) {
        setCategories(
          responseData?.list?.map(
            (category: { name: string; _id: string }) => ({
              label: category.name,
              value: category.name,
            })
          )
        );
        setPage({
          pagenum: responseData?.page,
          total: responseData?.totalCount,
        });
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    }
  }, []);

  useEffect(() => {
    fetchCategoryData();
  }, [fetchCategoryData]);

  const handleDateChange = (dateRange: [string | null, string | null]) => {
    const [startDate, endDate] = dateRange;
    const validDateRange: string[] = [startDate, endDate].filter(
      (date): date is string => date !== null
    );
    const deletedPrevioiusData = filterOptions.filter(
      (item) => !item.includes("Erstellt zwischen")
    );

    if (validDateRange.length === 2) {
      setSearchByDate(validDateRange);
      setFilterOptions([
        ...deletedPrevioiusData,
        formatDateRange(validDateRange, "Erstellt"),
      ]);
    }
  };

  const handlePersonSelect = () => {
    setOpenPersonSelect((prev) => !prev);
  };

  const handleOutsideClick = () => {
    setOpenPersonSelect(false);
    setSearchPerson("");
  };

  useEffect(() => {
    const fetchUserAndAnonUsersData = async () => {
      // Dispatch an action to reset authentication state
      try {
        const response = await getAllUserAndAnonUsers();
        setUserAndAnonUsers(
          response?.data?.data.map((item: { email: string; _id: string; userDetails: any }) => ({
            label: item?.email,
            value: item?._id,
            userDetails: {
              vorname: item.userDetails?.vorname || "",
              nachname: item.userDetails?.nachname || "",
              logo: item.userDetails?.logo || "",
            },
          })) as any[]
        );
      } catch (error) {
        errorResponseApiHandler(error as AxiosError);
      }
    };

    fetchUserAndAnonUsersData();
  }, []);

  useEffect(() => {
    const fetchTicketIds = async () => {
      try {
        const response = await getAllIdPropertyValues();
        setIds(response?.data?.data);
      } catch (error) {
        errorResponseApiHandler(error as AxiosError);
      }
    };

    fetchTicketIds();
  }, []);

  useEffect(() => {
    const fetchTicketIdNames = async () => {
      try {
        const response = await getTicketIdProperties();
        const keys = Object.keys(response?.data?.data);
        const mappedProperties = keys.slice(0, 5).map((key, index) => ({
          _id: key, // Use IDs like ID1, ID2, etc.
          value: `ID${index+1}`, // Use the value from the response
          readOnly: response[key]?.readOnly || false, // Optionally include readOnly
        }));
        setTicketProperties(mappedProperties);
      } catch (error) {
        errorResponseApiHandler(error as AxiosError);
      }
    };

    fetchTicketIdNames();
  }, []);
  const handleDeleteFilterOptions = (value: string) => {
    const isExitOnDateRange = value.includes("Erstellt");
    const isExistOnPerson = userAndAnonUsers?.some(
      (d: { label: string }) => d.label === value
    );
    const isExistOnId = (idName: string) =>
      ids?.some((d: any) => d.idName === idName && d.idValue === value);
    const isExisOnCategory = categories?.some(
      (d: { label: string }) => d.label === value
    );

    if (isExistOnPerson) {
      setSearchQueryPerson("");
    } else if (isExitOnDateRange) {
      setSearchByDate([]);
    } else if (isExisOnCategory) {
      setCategoryValue("");
    }

    const existingFilterOptions = filterOptions.filter((d) => d !== value);
    setFilterOptions(existingFilterOptions);
  };

  return (
    <PrivateRoute allowedRoles={[1, 2, 3] /* Admin, super admin and User role can access this route */}>
      <AdminLayout>
        <Breadcrumbs breadcrumbs={[{ href: "time-evaluation", text: "Zeitauswertung" }]} />
        <div className="flex flex-col space-y-8">
          <p className={`font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts`}>Zeitauswertung</p>
          <div className="bg-colorF3F3F3 text-lg p-4">
            <h6 className="font-bold">Hinweis</h6>
            <p className="text-color707070 mt-3">
              Die Zeitauswertung kann entsprechend der nachfolgenden Bedingungen konfiguriert und anschliessend als
              .xlsx Dokument heruntergeladen werden.
            </p>
          </div>
          <div>
            <div className="flex flex-wrap gap-4">
            {ids && ticketProperties.map((ticketProperty, index) => (
  <PrimaryDropdownSelect
    key={index}
    value=""
    label={ticketProperty._id}  // Set the label based on idName
    filterButtonDesignProps={{ paddingVertical: "12px" }}
    onChange={(e) => {
      const deletedPrevioiusData = filterOptions.filter(
        (item) =>
          !ids
            .filter((d: any) => d.idName === ticketProperty.value)
            .some((d: any) => d.idValue === item)
      );
      setFilterOptions([...deletedPrevioiusData, e.target.value]);
    }}
    options={ids
      .filter((d: any) => d.idName === ticketProperty.value)
      .map((id: any) => ({ label: id.idValue, value: id.idValue }))}
  />
))}

<PrimaryDropdownSelect
                value=""
                label="Kategorien"
                filterButtonDesignProps={{ paddingVertical: "12px" }}
                onChange={(e) => {
                  const deletedPrevioiusData = filterOptions.filter(
                    (item) => !categories?.some((d: { label: string }) => d.label === item)
                  );
                  setFilterOptions([...deletedPrevioiusData, e.target.value]);
                  setCategoryValue(e.target.value);
                }}
                options={categories}
              />
<div className="w-full md:w-fit">
                <div className="h-fit relative">
                  <OutsideClickHandler onOutsideClick={handleOutsideClick}>
                    <CustomDropdown
                      paddingTop="pt-[12px]"
                      rotate={openPersonSelect ? "rotate-180" : "rotate-0"}
                      onClick={handlePersonSelect}
                      label="Personen"
                    />
                    {openPersonSelect && (
                      <div className="absolute top-[107%] left-0 w-[350px] z-10 bg-white">
                        <CustomAutoComplete
                          options={
                            searchPerson
                              ? userAndAnonUsers
                              : [
                                  {
                                    label: AuthState.userData?.email,
                                    value: AuthState.userData?._id,
                                    userDetails: {
                                      nachname: AuthState.userData?.nachname,
                                      vorname: AuthState.userData?.vorname,
                                      logo: AuthState.userData?.logo,
                                    },
                                  },
                                ]
                          }
                          onChange={(e, value: any) => {
                            setSearchQueryPerson(value?.label);
                            const deletedPrevioiusData = filterOptions.filter(
                              (item) => !userAndAnonUsers?.some((d: { label: string }) => d.label === item)
                            );
                            setFilterOptions([...deletedPrevioiusData, value?.label]);
                            setOpenPersonSelect(false);
                            setSearchPerson("");
                          }}
                          onInputChange={(e, value: any) => {
                            setSearchPerson(value);
                          }}
                          searchData={setSearchPerson}
                        />
                      </div>
                    )}
                  </OutsideClickHandler>
                </div>
              </div>
              
              <div className="w-full md:w-fit">
                <div className="h-[48px]">
                  <DateRangePicker
                    paddingTop="pt-[12px]"
                    styleData={{
                      backgroundColor: "rgba(217, 26, 50, 0.1)",
                      textColor: themeColors.colorD91A32,
                    }}
                    label="Datumsbereich"
                    name="Suche"
                    onDateChange={handleDateChange}
                    value={searchByDate}
                    offsetY={-20}
                    containerHeight={"0"}
                  />
                </div>
              </div>
      <div className="w-full md:w-fit">
     <div className="h-fit md:max-w-[89px]">
    
      <CustomDropdown
                      paddingTop="pt-[12px]"
                      rotate={showOptions ? "rotate-180" : "rotate-0"}
                      isJustifyBetween
                      onClick={toggleOptions}
                      label="Dauer"
                    />
                          {showOptions && (
        <div ref={Radioref}>
          <RadioButtonGroup
            label=""
            options={durationRanges}
            value={duration}
            onChange={handleDurationChange}
            errorMessage={""} 
          />
          {duration === "custom" && (
            <TextInput
              label="Bis zu"
              type="number"
              variant="outlined"
              onChange={handleCustomDurationChange}
              sx={{
                '& .MuiOutlinedInput-root': {
                  width: '100px',
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    border: `2px solid ${themeColors.FilledInputBorderBottomColor}`,
                  },
                },
              }}
            />
          )}
        </div>
      )}
      </div>
    </div>
            </div>

            {filterOptions.length ? (
              <div className="flex mt-4 flex-wrap gap-4">
                {filterOptions?.map((d, i) => (
                  <Chip key={i} label={d} onDelete={() => handleDeleteFilterOptions(d)} />
                ))}
              </div>
            ) : null}
          </div>
          <button className="flex space-x-3 w-full md:w-fit items-center" onClick={handleDownload}>
            <span>
              <DownloadIconWithoutSideBorder width="32" height="32" color={themeColors.colorD91A32}/>
            </span>
            <h3 className="font-medium text-colorD91A32">Zeitauswertung exportieren</h3>
          </button>
        </div>
      </AdminLayout>
    </PrivateRoute>
  );
};

export default TimeEvaluation;
