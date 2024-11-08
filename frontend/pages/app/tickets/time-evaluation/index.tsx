import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";
import { useCallback, useContext, useEffect, useState, useRef } from "react";
import { themeColors } from "constants/colorCodes";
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
import {
  getTicketIdProperties,
  getAllTimeEvaluation,
} from "services/ticket/ticketService";
import { TicketProperty } from "@shared/interfaces/ticketInterface";
import RadioButtonGroup from "@blueprint/frontend/components/radioGroup/radioGroup";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { DownloadIconWithoutSideBorder } from "@blueprint/frontend/components/icons/icons";
import { formatDateRange, jsonToCSVDownload } from "utils";

const TimeEvaluation = () => {
  const [customDuration, setCustomDuration] = useState<string | undefined>();
  const [showOptions, setShowOptions] = useState(false);
  const Radioref = useRef<HTMLDivElement>(null);
  const [categories, setCategories] = useState<
    { label: string; value: string }[]
  >([]);
  const [page, setPage] = useState({ pagenum: 1, total: 0 });
  const [categoryMap, setCategoryMap] = useState<Record<string, string>>({});
  const [searchByDate, setSearchByDate] = useState<string[]>([]);
  const [openPersonSelect, setOpenPersonSelect] = useState(false);
  const [searchPerson, setSearchPerson] = useState("");
  const [userAndAnonUsers, setUserAndAnonUsers] = useState<
    { label: string; value: string; userDetails: any }[]
  >([]);
  const [searchQueryPerson, setSearchQueryPerson] = useState<string>("");
  const [ids, setIds] = useState<string[]>([]);
  const [ticketProperties, setTicketProperties] = useState<TicketProperty[]>(
    []
  );
  const [filterOptions, setFilterOptions] = useState<Record<string, string[]>>(
    {}
  );
  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: null, roleData: null },
  };
  const jsonData = [
    { name: "John Doe", age: 30, email: "john@example.com" },
    { name: "Jane Smith", age: 25, email: "jane@example.com" },
  ];
  const durationRanges = [
    { label: "< 1 h", value: "less_than_1h" },
    { label: " > 1 h", value: "more_than_1h" },
    { label: "Individuell", value: "custom" },
  ];

  const [duration, setDuration] = useState<string[]>([]); // Allow multiple selections
  const propertyIdKeys = ticketProperties.map((property) => property._id); // Assuming _id holds the property key

  const propertyIds = propertyIdKeys.flatMap((key, index) =>
    (filterOptions[key] || []).map((value: string) => ({
      index,
      value: value.split(" ").pop(), // Extract the ID portion
    }))
  );
  interface TicketResponse {
    ticketId: string;
    creatorEmail?: string;
    deviatedCreatorEmail?: string;
    ownerEmail?: string;
    idField1?: string;
    idField2?: string;
    idField3?: string;
    idField4?: string;
    idField5?: string;
    timeKeepings: Array<{
      Dauer: string;
      date: string;
      userEmail: string;
    }>;
  }
  
  interface FlattenedTicketForCSV {
    ticketId: string;
    creatorEmail: string;
    deviatedCreatorEmail: string;
    ownerEmail: string;
    idField1: string;
    idField2: string;
    idField3: string;
    idField4: string;
    idField5: string;
    Dauer: string;
    Date: string;
    UserEmail: string;
  }
  
  const exportTickets = async () => {
    const categoryIdsForApi = filterOptions.category?.map((name) => categoryMap[name]);
    const params = {
      propertyIds:propertyIds?.length? propertyIds: undefined,
      category: categoryIdsForApi?.length ? categoryIdsForApi: undefined,
      searchPersons: filterOptions.person?.length>0?[
        ...new Set(
          (filterOptions.person)
            .map((personLabel) => {
              const user = userAndAnonUsers.find(
                (u) => u.label === personLabel
              );
              return user?.value;
            })
            .filter((id): id is string => !!id) 
        ),
      ]:undefined,
      duration: filterOptions.duration
        ? filterOptions.duration.join(",")
        : undefined,
      searchByDate: searchByDate.length ? searchByDate.join(",") : undefined,
    };

    try {
      const response = await getAllTimeEvaluation(params);
      const tickets = response.data;
      const flattenedTickets: FlattenedTicketForCSV[] = tickets.flatMap(ticket => {
        if (ticket.timeKeepings && ticket.timeKeepings.length > 0) {
          return ticket.timeKeepings.map(timeKeeping => ({
            ticketId: ticket.ticketId,
            creatorEmail: ticket.creatorEmail || '',
            deviatedCreatorEmail: ticket.deviatedCreatorEmail || '',
            ownerEmail: ticket.ownerEmail || '',
            idField1: ticket.idField1 || '',
            idField2: ticket.idField2 || '',
            idField3: ticket.idField3 || '',
            idField4: ticket.idField4 || '',
            idField5: ticket.idField5 || '',
            Dauer: timeKeeping.Dauer,
            Date: timeKeeping.date,
            UserEmail: timeKeeping.userEmail,
          }));
        } else {
          // Ticket with no timeKeepings, add empty timekeeping fields
          return {
            ticketId: ticket.ticketId,
            creatorEmail: ticket.creatorEmail || '',
            deviatedCreatorEmail: ticket.deviatedCreatorEmail || '',
            ownerEmail: ticket.ownerEmail || '',
            idField1: ticket.idField1 || '',
            idField2: ticket.idField2 || '',
            idField3: ticket.idField3 || '',
            idField4: ticket.idField4 || '',
            idField5: ticket.idField5 || '',
            Dauer: '', // Empty because no timeKeeping
            Date: '',
            UserEmail: '',
          };
        }
      });
  
      // Download CSV with transformed data
      jsonToCSVDownload(flattenedTickets);
   //  console.log(tickets);
    } catch (error) {
      console.error("Error fetching ticket data:", error);
    }
  };

  const handleDurationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedValue = e.target.value;
    if (!selectedValue) return;

    setFilterOptions((prev) => {
      const updatedOptions = { ...prev };

      if (selectedValue !== "custom") {
        updatedOptions.duration = [
          ...(Array.isArray(updatedOptions.duration)
            ? updatedOptions.duration
            : []
          ).filter((val) => val !== "custom"), // Remove any placeholder "custom"
          `${selectedValue === "less_than_1h" ? "<1h" : ">1h"}`,
        ];
        setShowOptions(false);
        setDuration((prevDuration) => [
          ...(Array.isArray(prevDuration) ? prevDuration : []).filter(
            (val) => val !== "custom"
          ), // Remove any placeholder "custom"
          selectedValue,
        ]);
      } else {
        setDuration(["custom"]); // Wrap "custom" in an array to match the expected type
      }

      return updatedOptions;
    });
  };

  const handleCustomDurationChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const inputValue = event.target.value;
    if (!inputValue) return;

    setCustomDuration(`${inputValue}h`);

    setFilterOptions((prev) => {
      const nonCustomDurations = Array.isArray(prev.duration)
        ? prev.duration.filter((dur) => dur !== "custom") // Remove any placeholder "custom"
        : [];

      return {
        ...prev,
        duration: [...nonCustomDurations, `${inputValue}h`],
      };
    });
  };

  const handleCategorySelect = (selectedCategoryId: string, selectedCategoryName: string) => {
    setFilterOptions((prev) => ({
      ...prev,
      category: prev.category ? [...prev.category, selectedCategoryName] : [selectedCategoryName],
    }));
  
    setCategoryMap((prev) => ({
      ...prev,
      [selectedCategoryName]: selectedCategoryId, // Store the name-to-ID mapping
    }));
  };
  
  
  
  const toggleOptions = (): void => {
    setShowOptions((prevState) => !prevState);
  };
  const handleClickOutsideDauer = () => {
    setShowOptions(false);
  };

  // const fetchCategoryData = useCallback(async (pagenum: number = 1) => {
  //   try {
  //     const response = await getTicketCategories(
  //       pagenum,
  //       process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
  //       ""
  //     );
  //     const responseData = response?.data?.data;

  //     if (response?.status === 200) {
  //       setCategories(
  //         responseData?.list?.map(
  //           (category: { name: string; _id: string }) => ({
  //             label: category.name,
  //             value: category.name,
  //           })
  //         )
  //       );
  //       setPage({
  //         pagenum: responseData?.page,
  //         total: responseData?.totalCount,
  //       });
  //     }
  //   } catch (error) {
  //     errorResponseApiHandler(error as AxiosError);
  //   }
  // }, []);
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
              label: category.name, // Display name
              value: category._id,  // Store _id for API requests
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
  
  const handleDateChange = (dateRange: [string | null, string | null]) => {
    const [startDate, endDate] = dateRange;
    const validDateRange: string[] = [startDate, endDate].filter(
      (date): date is string => date !== null
    );
    if (validDateRange.length === 2) {
      setSearchByDate(validDateRange);
      setFilterOptions((prev) => ({
        ...prev,
        date: [formatDateRange(validDateRange, "Erstellt")],
      }));
    }
  };

  const handlePersonSelect = () => {
    setOpenPersonSelect((prev) => !prev);
  };

  const handleOutsideClick = () => {
    setOpenPersonSelect(false);
    setSearchPerson("");
  };

  const handleDeleteFilterOptions = (key: string, value: string) => {
    setFilterOptions((prev) => {
      const updatedValues = prev[key]?.filter((item) => item !== value) || [];
      const updatedFilterOptions = { ...prev, [key]: updatedValues };
      if (updatedValues.length === 0) {
        delete updatedFilterOptions[key];
      }

      return updatedFilterOptions;
    });

    // Check which type of filter was deleted and reset associated states if needed
    const isExitOnDateRange = value.includes("Erstellt");
    const isExistOnPerson = userAndAnonUsers?.some(
      (d: { label: string }) => d.label === value
    );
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
  };

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const userAndAnonUsersResponse = await getAllUserAndAnonUsers();
        setUserAndAnonUsers(
          userAndAnonUsersResponse?.data?.data.map(
            (item: { email: string; _id: string; userDetails: any }) => ({
              label: item?.email,
              value: item?._id,
              userDetails: {
                vorname: item.userDetails?.vorname || "",
                nachname: item.userDetails?.nachname || "",
                logo: item.userDetails?.logo || "",
              },
            })
          ) as any[]
        );
        const ticketIdsResponse = await getAllIdPropertyValues();
        setIds(ticketIdsResponse?.data?.data);
        const ticketIdNamesResponse = await getTicketIdProperties();
        const keys = Object.keys(ticketIdNamesResponse?.data?.data);
        const mappedProperties = keys.slice(0, 5).map((key, index) => ({
          _id: key,
          value: `ID${index + 1}`,
          readOnly: ticketIdNamesResponse[key]?.readOnly || false,
        }));
        setTicketProperties(mappedProperties);
      } catch (error) {
        errorResponseApiHandler(error as AxiosError);
      }
    };

    fetchAllData();
  }, []);

  useEffect(() => {
    fetchCategoryData();
  }, [fetchCategoryData]);

  return (
    <PrivateRoute
      allowedRoles={
        [1, 2, 3] /* Admin, super admin and User role can access this route */
      }
    >
      <AdminLayout>
        <Breadcrumbs
          breadcrumbs={[{ href: "time-evaluation", text: "Zeitauswertung" }]}
        />
        <div className="flex flex-col space-y-8">
          <p
            className={`font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts`}
          >
            Zeitauswertung
          </p>
          <div className="bg-colorF3F3F3 text-lg p-4">
            <h6 className="font-bold">Hinweis</h6>
            <p className="text-color707070 mt-3">
              Die Zeitauswertung kann entsprechend der nachfolgenden Bedingungen
              konfiguriert und anschliessend als .xlsx Dokument heruntergeladen
              werden.
            </p>
          </div>
          <div>
            <div className="flex flex-wrap gap-4">
              {ids &&
                ticketProperties.map((ticketProperty, index) => (
                  <PrimaryDropdownSelect
                    key={index}
                    value=""
                    label={ticketProperty._id} // Set the label based on idName
                    filterButtonDesignProps={{ paddingVertical: "12px" }}
                    onChange={(e) => {
                      const selectedValue = e.target.value;
                      setFilterOptions((prev) => ({
                        ...prev,
                        [ticketProperty._id]: prev[ticketProperty._id]
                          ? [
                              ...prev[ticketProperty._id],
                              `${ticketProperty._id} ${selectedValue}`,
                            ]
                          : [`${ticketProperty._id} ${selectedValue}`],
                      }));
                    }}
                    options={ids
                      .filter((d: any) => d.idName === ticketProperty.value)
                      .map((id: any) => ({
                        label: id.idValue,
                        value: id.idValue,
                      }))}
                  />
                ))}

              <PrimaryDropdownSelect
                value=""
                label="Kategorien"
                filterButtonDesignProps={{ paddingVertical: "12px" }}
                onChange={(e) => {
                  const selectedOption = categories.find(cat => cat.value === e.target.value);
                  if (selectedOption) {
                    handleCategorySelect(selectedOption.value, selectedOption.label);
                  }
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
                      <div className="absolute top-[100%] left-0 w-[350px] z-10 bg-white">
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
                            setFilterOptions((prev) => ({
                              ...prev,
                              person: prev.person
                                ? [...prev.person, value?.label]
                                : [value?.label],
                            }));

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
                    offsetY={-11}
                    containerHeight={"0"}
                    calendarPosition="bottom-left"
                    className="no-border-radius"
                  />
                </div>
              </div>
              <div className="w-full md:w-fit">
                <div className="h-fit md:max-w-[89px]">
                  <OutsideClickHandler onOutsideClick={handleClickOutsideDauer}>
                    <CustomDropdown
                      paddingTop="pt-[12px]"
                      rotate={showOptions ? "rotate-180" : "rotate-0"}
                      isJustifyBetween
                      onClick={toggleOptions}
                      label="Dauer"
                    />
                    <div style={{ position: "relative" }}>
                      {showOptions && (
                        <div
                          ref={Radioref}
                          className="absolute top-full left-0 z-10 shadow-2xl bg-white py-2"
                        >
                          <RadioButtonGroup
                            label=""
                            options={durationRanges}
                            value={duration}
                            onChange={handleDurationChange}
                            errorMessage={""}
                          />
                          {duration.includes("custom") && (
                            <TextInput
                              label="Bis zu"
                              type="number"
                              variant="outlined"
                              onChange={handleCustomDurationChange}
                              sx={{
                                "& .MuiOutlinedInput-root": {
                                  marginLeft: "18px",
                                  width: "100px",
                                  "&.Mui-focused .MuiOutlinedInput-notchedOutline":
                                    {
                                      border: `2px solid ${themeColors.FilledInputBorderBottomColor}`,
                                    },
                                },
                              }}
                            />
                          )}
                        </div>
                      )}
                    </div>
                  </OutsideClickHandler>
                </div>
              </div>
            </div>
            <div className="relative">
              {Object.keys(filterOptions).length ? (
                <div className="fabsolute top-0 flex mt-4 flex-wrap gap-4">
                  {Object.entries(filterOptions).flatMap(([key, values]) =>
                    values.map((value, i) => (
                      <Chip
                        key={`${key}-${i}`}
                        label={value}
                        onDelete={() => handleDeleteFilterOptions(key, value)}
                      />
                    ))
                  )}
                </div>
              ) : (
                <div className="h-8 mt-4"></div>
              )}
            </div>
          </div>
          <button
            className="flex space-x-3 w-full md:w-fit items-center"
            onClick={exportTickets}
          >
            <span>
              <DownloadIconWithoutSideBorder
                width="32"
                height="32"
                color={themeColors.colorD91A32}
              />
            </span>
            <h3 className="font-medium text-colorD91A32">
              Zeitauswertung exportieren
            </h3>
          </button>
        </div>
      </AdminLayout>
    </PrivateRoute>
  );
};
export default TimeEvaluation;
