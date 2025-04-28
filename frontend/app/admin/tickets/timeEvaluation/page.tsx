"use client";

import { useCallback, useContext, useEffect, useState, useRef } from "react";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import {
  getClassifications,
  getAllIdPropertyValues,
} from "@blueprint/frontend/services/ticket/ticketService";
import { getAllUserAndAnonUsers } from "@blueprint/frontend/services/user/userService";
import {
  getTicketIdProperties,
  getAllTimeEvaluation,
} from "@blueprint/frontend/services/ticket/ticketService";
import { TimeEvaluationRender } from "views/ticket/timeEvaluationRender";
import {
  formatDateRange,
  jsonToCSVDownload,
} from "@blueprint/frontend/utils/tickets";
import {
  FlattenedTicketForCSV,
  TicketForCsv,
  TicketProperty,
  FilterOptions,
} from "@blueprint/shared/interfaces/ticket/ticketInterface";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { AuthContext } from "context/auth.context";

const TimeEvaluation = () => {
  const router = useRouter();
  const [customDuration, setCustomDuration] = useState<string | undefined>();
  const [showOptions, setShowOptions] = useState(false);
  const radioref = useRef<HTMLDivElement | null>(null);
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
  const [duration, setDuration] = useState<string[]>([]);
  const [ticketProperties, setTicketProperties] = useState<TicketProperty[]>(
    []
  );
  const [filterOptions, setFilterOptions] = useState<FilterOptions>({});
  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: null, roleData: null },
  };
  const durationRanges = [
    { label: "< 1 h", value: "less_than_1h" },
    { label: " > 1 h", value: "more_than_1h" },
    { label: "Individuell", value: "custom" },
  ];

  const propertyIdKeys = ticketProperties.map((property) => property._id);
  const propertyIds = propertyIdKeys.flatMap((key, index) =>
    (filterOptions[key] || []).map((value: string) => ({
      index,
      value: value.split(" ").pop(), // Extract the ID portion
    }))
  );

  const exportTickets = async () => {
    const categoryIdsForApi = filterOptions.category?.map(
      (name) => categoryMap[name]
    );
    const params = {
      propertyIds: propertyIds?.length ? propertyIds : undefined,
      category: categoryIdsForApi?.length ? categoryIdsForApi : undefined,
      searchPersons:
        filterOptions.person?.length > 0
          ? Array.from(
              new Set(
                filterOptions.person
                  .map((personLabel) => {
                    const user = userAndAnonUsers.find(
                      (u) => u.label === personLabel
                    );
                    return user?.value;
                  })
                  .filter((id): id is string => !!id)
              )
            )
          : undefined,
      duration: filterOptions.duration
        ? filterOptions.duration.join(",")
        : undefined,
      searchByDate: searchByDate.length ? searchByDate.join(",") : undefined,
    };

    try {
      const response = await getAllTimeEvaluation(params);
      const tickets = response.data;

      const flattenedTickets: FlattenedTicketForCSV[] = tickets.flatMap(
        (ticket: TicketForCsv) => {
          const dynamicFields: Record<string, string> = {};

          ticketProperties.forEach((ticketProperty, index) => {
            let fieldValue = "";
            switch (index) {
              case 0:
                fieldValue = ticket.idField1 || "";
                break;
              case 1:
                fieldValue = ticket.idField2 || "";
                break;
              case 2:
                fieldValue = ticket.idField3 || "";
                break;
              case 3:
                fieldValue = ticket.idField4 || "";
                break;
              case 4:
                fieldValue = ticket.idField5 || "";
                break;
              default:
                fieldValue = "";
            }

            dynamicFields[ticketProperty._id] = fieldValue;
          });
          if (ticket.timeKeepings && ticket.timeKeepings.length > 0) {
            return ticket.timeKeepings.map((timeKeeping) => ({
              TicketId: ticket.ticketId,
              CreatorEmail: ticket.creatorEmail || "",
              DeviatedCreatorEmail: ticket.deviatedCreatorEmail || "",
              OwnerEmail: ticket.ownerEmail || "",
              ...dynamicFields,
              Kategory: ticket?.classification1Id,
              Dauer: timeKeeping.Dauer,
              Date: timeKeeping.date,
              TimekeepingCreator: timeKeeping.userEmail,
            }));
          } else {
            return {
              TicketId: ticket.ticketId,
              CreatorEmail: ticket.creatorEmail || "",
              DeviatedCreatorEmail: ticket.deviatedCreatorEmail || "",
              OwnerEmail: ticket.ownerEmail || "",
              ...dynamicFields,
              Kategory: ticket?.classification1Id || "",
              Dauer: "",
              Date: "",
              TimekeepingCreator: "",
            };
          }
        }
      );

      jsonToCSVDownload(flattenedTickets);
    } catch (error) {
      console.log("Error fetching ticket data:", error);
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
        ? prev.duration.filter((dur) => dur !== "custom")
        : [];

      return {
        ...prev,
        duration: [...nonCustomDurations, `${inputValue}h`],
      };
    });
  };

  const handleCategorySelect = (
    selectedCategoryId: string,
    selectedCategoryName: string
  ) => {
    setFilterOptions((prev) => ({
      ...prev,
      category: prev.category
        ? [...prev.category, selectedCategoryName]
        : [selectedCategoryName],
    }));

    setCategoryMap((prev) => ({
      ...prev,
      [selectedCategoryName]: selectedCategoryId,
    }));
  };

  const toggleOptions = (): void => {
    setShowOptions((prevState) => !prevState);
  };
  const handleClickOutsideDauer = () => {
    setShowOptions(false);
  };

  const fetchCategoryData = useCallback(async (pagenum: number = 1) => {
    try {
      const response = await getClassifications(
        1,
        1,
        process.env.NEXT_PUBLIC_PAGINATION_LIMIT || "10",
        ""
      );
      const responseData = response?.data?.data;

      if (response?.status === 200) {
        setCategories(
          responseData?.list?.map(
            (category: { name: string; _id: string }) => ({
              label: category.name,
              value: category._id,
            })
          )
        );
        setPage({
          pagenum: responseData?.page,
          total: responseData?.totalCount,
        });
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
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
      // setCategories([]);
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
        errorResponseApiHandler(error as AxiosError, router);
      }
    };

    fetchAllData();
  }, []);

  useEffect(() => {
    fetchCategoryData();
  }, [fetchCategoryData]);

  return (
    <TimeEvaluationRender
      ids={ids}
      ticketProperties={ticketProperties}
      categories={categories}
      userAndAnonUsers={userAndAnonUsers}
      searchByDate={searchByDate}
      filterOptions={filterOptions}
      duration={duration}
      showOptions={showOptions}
      openPersonSelect={openPersonSelect}
      handleCategorySelect={handleCategorySelect}
      handleDeleteFilterOptions={handleDeleteFilterOptions}
      handleDateChange={handleDateChange}
      toggleOptions={toggleOptions}
      exportTickets={exportTickets}
      handleDurationChange={handleDurationChange}
      handleCustomDurationChange={handleCustomDurationChange}
      handlePersonSelect={handlePersonSelect}
      handleOutsideClick={handleOutsideClick}
      setSearchQueryPerson={setSearchQueryPerson}
      setFilterOptions={setFilterOptions}
      setSearchPerson={setSearchPerson}
      searchPerson={searchPerson}
      radioref={radioref}
      AuthState={AuthState}
      durationRanges={durationRanges}
      handleClickOutsideDauer={handleClickOutsideDauer}
      setOpenPersonSelect={setOpenPersonSelect}
    />
  );
};
export default TimeEvaluation;
