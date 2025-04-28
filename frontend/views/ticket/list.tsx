"use client";

import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { AxiosError } from "axios";
import { useParams, usePathname, useRouter } from "next/navigation";
import CustomDropdown from "./customDropdown";
import TicketListTable from "./ticketListTable";
import {
  getTicketOwners,
  getTickets,
} from "@blueprint/frontend/services/ticket/ticketService";
import { getAllUserAndAnonUsers } from "@blueprint/frontend/services/user/userService";
import AppBreadcrumbs from "components/breadCrumbs/breadCrumbs";
import OutsideClickHandler from "@blueprint/frontend/components/outsideClickHandler/outsideClickHandler";
import PrimaryDropdownSelect from "@blueprint/frontend/components/filterButton/filterButton";
import FilterButtonMultiSelect from "@blueprint/frontend/components/filterButtonMultiSelect/filterButtonMultiSelect";
import { formatDateRange } from "@blueprint/frontend/utils/tickets";
import { ITicket } from "@blueprint/shared/interfaces/ticket/ticketInterface";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import DateRangePicker from "@blueprint/frontend/components/datePicker/dateRangePicker";
import CustomAutoComplete from "@blueprint/frontend/components/customAutoComplete/customAutoComplete";
import Chip from "@blueprint/frontend/components/chip/chip";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import {
  allocationDropdownData,
  statusDropDownData,
} from "@blueprint/frontend/constants/filterData";
import { AuthContext } from "context/auth.context";
import { TicketContext } from "context/ticket.context";

export default function TicketList() {
  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: null, roleData: null }, // Initialize roleData with null
  };
  const [filter, setFilter] = useState<string[]>([]);
  const [searchByDate, setSearchByDate] = useState<string[]>([]);
  const [searchByFollowUpDate, setSearchByFollowUpDate] = useState<string[]>(
    []
  );
  const [ticketList, setTicketList] = useState<ITicket[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>(""); //search query for by Id,title, and ticket context
  const [searchQueryPerson, setSearchQueryPerson] = useState<string>(""); //this is for label
  const [searchQueryPersonValue, setSearchQueryPersonValue] =
    useState<string>(""); // this the id that is to send in Service
  const [page, setPage] = useState({ pagenum: 1, total: 0 });
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false); // Track loading state
  const [hasMore, setHasMore] = useState(true);
  const { status } = useParams();
  const [allocation, setAllocation] = useState("");
  const [userAndAnonUsers, setUserAndAnonUsers] = useState<
    { label: string; value: string; userDetails: any }[]
  >([]);
  const [users, setUsers] = useState<
    { label: string; value: string; userDetails: any }[]
  >([]);
  const ticketContext = useContext(TicketContext);
  const pathname = usePathname();
  const [filterOptions, setFilterOptions] = useState<string[]>([]);
  const [searchPerson, setSearchPerson] = useState("");
  const [openPersonSelect, setOpenPersonSelect] = useState(false);

  useEffect(() => {
    if (status === undefined) {
      setFilter([]);
    } else if (typeof status === "string") {
      setFilter([status]); // If status is a string, set it as an array with a single value
    } else if (Array.isArray(status)) {
      setFilter(status); // If status is already an array, set it directly
    }
  }, [status]);
  const deepEqual = (obj1: any, obj2: any) => {
    if (obj1 === obj2) return true;
    if (
      typeof obj1 !== "object" ||
      obj1 === null ||
      typeof obj2 !== "object" ||
      obj2 === null
    )
      return false;

    const keys1 = Object.keys(obj1);
    const keys2 = Object.keys(obj2);
    if (keys1.length !== keys2.length) return false;
    for (let key of keys1) {
      if (!deepEqual(obj1[key], obj2[key])) {
        return false;
      }
    }
    return true;
  };
  const prevTicketStatus = useRef(ticketContext?.state.totalTicketsByStatus);
  const prevOwnersTicketStatus = useRef(
    ticketContext?.state.ownersTicketsByStatus
  );
  useEffect(() => {
    if (ticketContext) {
      const { totalTicketsByStatus, ownersTicketsByStatus } =
        ticketContext?.state;

      // Manually compare the previous and current ticket statuses
      if (
        !deepEqual(totalTicketsByStatus, prevTicketStatus.current) ||
        !deepEqual(ownersTicketsByStatus, prevOwnersTicketStatus.current)
      ) {
        // Update previous state references
        prevTicketStatus.current = totalTicketsByStatus;
        prevOwnersTicketStatus.current = ownersTicketsByStatus;

        // Re-fetch the ticket list if the ticket counts have changed
        fetchData();
      }
    }
  }, [
    ticketContext?.state.totalTicketsByStatus,
    ticketContext?.state.ownersTicketsByStatus,
  ]);
  // ! get users
  async function getUsers(search: string) {
    try {
      const response = await getTicketOwners(search as string);

      if (response?.status === 200) {
        setUsers(
          response?.data?.data?.list?.map(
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
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    }
  }
  useEffect(() => {
    getUsers("");
  }, []);

  /**
   * Fetches CMS list data with pagination and search query.
   * @param {number} pagenum - The page number to fetch.
   */
  const fetchData = useCallback(
    async (pagenum: number = 1, scrolled: boolean = false) => {
      try {
        setIsLoading(true);
        const _id = AuthState?.userData?._id;
        if (!_id) return;
        let response: any;
        if (pathname === "/app/tickets/my") {
          response = await getTickets(
            pagenum,
            process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
            searchQuery,
            searchQueryPersonValue
              ? searchQueryPersonValue
              : AuthState?.userData?._id,
            allocation,
            status ? (Array.isArray(status) ? status : [status]) : filter,
            searchByDate,
            searchByFollowUpDate,
            true
          );
        } else
          response = await getTickets(
            pagenum,
            process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
            searchQuery,
            searchQueryPersonValue,
            allocation,
            status ? (Array.isArray(status) ? status : [status]) : filter,
            searchByDate,
            searchByFollowUpDate,
            false
          );
        let responseList;
        const responseData = response?.data?.data;
        responseList = response?.data?.data?.list;

        if (response?.status === 200) {
          if (scrolled) setTicketList((prev) => [...prev, ...responseList]);
          else setTicketList(responseList);
          setPage({
            pagenum: responseData?.page,
            total: responseData?.totalCount,
          });
          setHasMore(
            responseData?.totalCount >
              pagenum *
                parseInt(process.env.NEXT_PUBLIC_PAGINATION_LIMIT || "10")
          ); // Check if more data exists
        }
      } catch (error) {
        errorResponseApiHandler(error as AxiosError, router);
      } finally {
        setIsLoading(false);
        scrolled = false;
      }
    },
    [
      AuthState?.userData?._id,
      searchQuery,
      searchByDate,
      searchByFollowUpDate,
      filter,
      searchQueryPerson,
      allocation,
    ]
  );

  const handleScroll = () => {
    const scrollContainer = document.querySelector(".app-main-content"); // Select your scrollable container

    if (scrollContainer) {
      // Check if the element exists
      const { scrollHeight, scrollTop, clientHeight } = scrollContainer;

      if (hasMore && !isLoading && scrollTop + clientHeight >= scrollHeight) {
        fetchData(page.pagenum + 1, true); // Fetch next page on scroll end
      }
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hasMore, isLoading]);

  useEffect(() => {
    const fetchUserAndAnonUsersData = async () => {
      // Dispatch an action to reset authentication state
      try {
        setIsLoading(true);
        const response = await getAllUserAndAnonUsers();
        setUserAndAnonUsers(
          response?.data?.data.map(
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
      } catch (error) {
        errorResponseApiHandler(error as AxiosError, router);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserAndAnonUsersData();
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleDateChange = (dateRange: [string | null, string | null]) => {
    const [startDate, endDate] = dateRange;
    // Filter out null values and ensure the result is an array of strings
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

  const handleFolloUpDateChange = (
    followUpDateRange: [string | null, string | null]
  ) => {
    const [startDate, endDate] = followUpDateRange;
    // Filter out null values and ensure the result is an array of strings
    const validFollowUpDateRange: string[] = [startDate, endDate].filter(
      (date): date is string => date !== null
    );
    const deletedPrevioiusData = filterOptions.filter(
      (item) => !item.includes("Wiedervorlage")
    );
    // Only set the state if both dates are valid strings
    if (validFollowUpDateRange.length === 2) {
      setSearchByFollowUpDate(validFollowUpDateRange);
      setFilterOptions([
        ...deletedPrevioiusData,
        formatDateRange(validFollowUpDateRange, "Wiedervorlage"),
      ]);
    }
  };

  const handleDeleteFilterOptions = (value: string) => {
    const isExitOnAlocationDropdownData = allocationDropdownData.some(
      (d) => d.value === value
    );
    const isExitOnStatusDropdownData = statusDropDownData.some(
      (d) => d.label === value
    );
    const isExitOnDateRange = value.includes("Erstellt");
    const isExitOnFollowUpDateRange = value.includes("Wiedervorlage");
    const isExistOnPerson = userAndAnonUsers?.some(
      (d: { label: string }) => d.label === value
    );

    if (isExitOnAlocationDropdownData) {
      setAllocation("");
    } else if (isExitOnStatusDropdownData) {
      const correspondingValue = statusDropDownData.find(
        (item) => item.label === value
      )?.value;

      if (correspondingValue) {
        // Filter out the corresponding value from the current filter state
        const existingStatusData = filter.filter(
          (d) => d !== correspondingValue
        );

        // Update the filterOptions as well (remove the label from filterOptions)
        const updatedFilterOptions = filterOptions.filter((d) => d !== value);

        // Set the updated filter and filterOptions
        setFilter(existingStatusData); // Set the values in the filter
        setFilterOptions(updatedFilterOptions); // Set the labels in the filterOptions
      }
    } else if (isExistOnPerson) {
      setSearchQueryPerson("");
      setSearchQueryPersonValue("");
    } else if (isExitOnDateRange) {
      setSearchByDate([]);
    } else if (isExitOnFollowUpDateRange) {
      setSearchByFollowUpDate([]);
    }

    // Remove the value from filter options in all cases
    const existingFilterOptions = filterOptions.filter((d) => d !== value);
    setFilterOptions(existingFilterOptions);
  };

  const handlePersonSelect = () => {
    setOpenPersonSelect((prev) => !prev);
  };

  const handleOutsideClick = () => {
    setOpenPersonSelect(false);
    setSearchPerson("");
  };

  return (
    <>
      <AppBreadcrumbs breadcrumbs={[{ href: "tickets", text: "Tickets" }]} />
      {/* Title for the ticket page */}
      <div className="flex items-center justify-between">
        <p
          className={`font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts`}
        >
          {pathname === "/app/tickets/my"
            ? "Meine Tickets"
            : pathname === "/app/tickets"
              ? "Alle Tickets"
              : ""}
        </p>
        <div className="flex items-center space-x-4">
          <TextInput
            type="text"
            label="Suche"
            name="Suche"
            value={searchQuery || ""}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
      <div className="flex mt-10 flex-wrap gap-4">
        <div className="md:w-fit md:translate-y-[-1px] translate-y-0 w-full">
          <PrimaryDropdownSelect
            label="Zuweisung"
            value=""
            filterButtonDesignProps={{ paddingVertical: "12px" }}
            onChange={(e) => {
              setAllocation(e.target.value);
              const deletedPrevioiusData = filterOptions.filter(
                (item) =>
                  !allocationDropdownData.some(
                    (d: { value: string }) => d.value === item
                  )
              );
              setFilterOptions([...deletedPrevioiusData, e.target.value]);
            }}
            options={allocationDropdownData}
          />
        </div>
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
            value={filter || []} // Ensure value is an array
            onChange={(e) => {
              const { value } = e.target;

              // Get the selected values (array)
              const selectedValues =
                typeof value === "string" ? value.split(",") : value;

              // Find the corresponding labels for the selected values
              const selectedLabels = statusDropDownData
                .filter((item) => selectedValues.includes(item.value))
                .map((item) => item.label); // Get the labels

              // Filter previous options that are no longer selected
              const deletedPreviousFilter = filterOptions.filter(
                (item) => !statusDropDownData.some((d) => d.label === item)
              );
              const deletedPreviousFilterData = filterOptions.filter(
                (item) => !statusDropDownData.some((d) => d.value === item)
              );

              // Update filter options with the labels corresponding to the selected values
              setFilterOptions([...deletedPreviousFilter, ...selectedLabels]);

              // Map the labels back to their values
              const updatedFilter = statusDropDownData
                .filter((item) => selectedLabels.includes(item.label)) // Get remaining selected items
                .map((item) => item.value);

              // Combine the deleted previous filter values and the updated filter values
              setFilter(updatedFilter);
            }}
            options={statusDropDownData}
          />
        </div>
        <div className="w-full md:w-fit">
          <div className="h-fit relative">
            <OutsideClickHandler onOutsideClick={handleOutsideClick}>
              <CustomDropdown
                rotate={openPersonSelect ? "rotate-180" : "rotate-0"}
                onClick={handlePersonSelect}
                label="Personen"
              />
              {openPersonSelect && (
                <div className="absolute top-[100%] left-0 w-full md:w-[350px] z-10 bg-white">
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
                      setSearchQueryPersonValue(value?.value);
                      const deletedPrevioiusData = filterOptions.filter(
                        (item) =>
                          !userAndAnonUsers?.some(
                            (d: { label: string }) => d.label === item
                          )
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
              styleData={{
                backgroundColor: "rgba(217, 26, 50, 0.1)",
                textColor: themeColors.colorD91A32,
              }}
              offsetY={-11}
              label="Erstelldatum"
              name="Suche"
              onDateChange={handleDateChange}
              value={searchByDate}
              calendarPosition="bottom-left"
              className="no-border-radius"
            />
          </div>
        </div>
        <div className="w-full md:w-fit">
          <div className="h-[48px]">
            <DateRangePicker
              styleData={{
                backgroundColor: "rgba(217, 26, 50, 0.1)",
                textColor: themeColors.colorD91A32,
              }}
              label="Wiedervorlage"
              name="FllowUp"
              onDateChange={handleFolloUpDateChange}
              value={searchByDate}
              offsetY={-11}
              calendarPosition="bottom-left"
              className="no-border-radius"
            />
          </div>
        </div>
      </div>
      {filterOptions.length ? (
        <div className="flex mt-4 flex-wrap gap-4">
          {filterOptions?.map((d, i) => (
            <Chip
              key={i}
              label={d}
              onDelete={() => handleDeleteFilterOptions(d)}
            />
          ))}
        </div>
      ) : null}
      {page?.total >= 0 && (
        <div className="flex justify-between items-center gap-4 whitespace-nowrap">
          <div className="grid grid-cols-1 lg:grid-cols-1 mb-[-15px]"></div>
        </div>
      )}
      <TicketListTable
        getUsers={getUsers}
        fetchData={fetchData}
        users={users}
        userAndAnonUsers={userAndAnonUsers}
        ticketList={ticketList}
      />
    </>
  );
}
