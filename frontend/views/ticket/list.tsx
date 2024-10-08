import Table from "@blueprint/frontend/components/table/table";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { AxiosError } from "axios";
import { themeColors } from "constants/colorCodes";
import { useRouter } from "next/router";
import { useCallback, useContext, useEffect, useRef, useState } from "react";
import {
  assignTicketOwner,
  getTicketOwners,
  getTickets,
  updateTicketCreator,
  updateTicketStatus,
} from "services/ticket/ticketService";
import { ITicket } from "@shared/interfaces/ticketInterface";
import Dropdown from "@blueprint/frontend/components/dropdown/dropdown";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { AuthContext } from "context/auth.context";
import DateRangePicker from "@blueprint/frontend/components/dateRangePicker/dateRangePicker";
import DropdownMultiSelect from "@blueprint/frontend/components/dropdown/dropdownMulti";
import CustomAutoComplete from "@blueprint/frontend/components/customAutoComplete/customAutoComplete";
import { getAllUserAndAnonUsers } from "services/user/userService";
import { TicketContext } from "context/ticket.context";
import Chip from "@blueprint/frontend/components/chip/chip";
import CustomDropdown from "./customDropdown";
import OutsideClickHandler from "components/outsideClickHandler/outsideClickHandler";
import PrimaryDropdownSelect from "components/filterButton/filterButton";
import Popover from "@blueprint/frontend/components/popover/popover";


interface TableColumn {
  header: string;
  key?: string;
  render?: (item: any) => JSX.Element;
  thClassName?: string;
  tdClassName?: string;
  dropdownOptions?: string[];
  onDropdownChange?: (selectedOption: string) => void;
  sortable?: boolean;
  sortOrder?: "ascending" | "descending";
}

const allocationDropdownData = [
  { label: "Assigned", value: "assigned" },
  { label: "Unassigned", value: "unassigned" },
];
const statusDropDownData = [
  { value: "open", label: "open" },
  {
    value: "in_progress",
    label: "in_progress",
  },
  { value: "follow_up", label: "follow_up" },
  { value: "archived", label: "archived" },
  {
    value: "closed",
    label: "closed",
  },
  {
    value: "discussion",
    label: "discussion",
  },
];


function formatDateRange(dates: string[], labelName: string): string {
  // Helper function to format a single date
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
  const { status } = router.query;
  const [edit, setEdit] = useState<{
    hoverEditCreator: boolean;
    itemId: string | undefined;
    id: string | undefined;
    hoverEditAssignee: boolean;
    isEdit: { editFor?: string; editForId?: string };
  }>({
    hoverEditCreator: false,
    itemId: "",
    id: "",
    hoverEditAssignee: false,
    isEdit: {},
  });
  const [allocation, setAllocation] = useState("");
  const [userAndAnonUsers, setUserAndAnonUsers] = useState<
    { label: string; value: string }[]
  >([]);
  const [users, setUsers] = useState<{ label: string; value: string }[]>([]);
  const ticketContext = useContext(TicketContext);
  const { pathname, query } = useRouter();
  const route = { pathname, query };
  const [ownerOnly, setOwnerOnly] = useState(false);
  const [filterOptions, setFilterOptions] = useState<string[]>([]);
  const [deleteFilter, setDeleteFilter] = useState("");
  const creatorRef = useRef<HTMLDivElement | null>(null);
  const assigneeRef = useRef<HTMLDivElement | null>(null);
  const [searchCreator, setSearchCreator] = useState("");
  const [searchAssignee, setSearchAssignee] = useState("");
  const [searchPerson, setSearchPerson] = useState("");
  const [openPersonSelect, setOpenPersonSelect] = useState(false);
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [assigneeAnchor, setAssigneeAnchor] = useState<HTMLElement | null>(null);
  const assigneeOpen = Boolean(assigneeAnchor);
  const open = Boolean(anchor);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchor(anchor ? null : event.currentTarget);
  };

  const handleAssigneeClick = (event: React.MouseEvent<HTMLElement>) => {
    setAssigneeAnchor(assigneeAnchor ? null : event.currentTarget);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        creatorRef.current &&
        !creatorRef.current.contains(event.target as Node)
      ) {
        setEdit({
          hoverEditCreator: false,
          itemId: "",
          id: "",
          hoverEditAssignee: false,
          isEdit: {},
        });
        setSearchCreator("");
        setAnchor(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [creatorRef]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        assigneeRef.current &&
        !assigneeRef.current.contains(event.target as Node)
      ) {
        setEdit({
          hoverEditCreator: false,
          itemId: "",
          id: "",
          hoverEditAssignee: false,
          isEdit: {},
        });
        setSearchAssignee("");
        setAssigneeAnchor(null)
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [assigneeRef]);


  useEffect(() => {
    if(status===undefined)
      {setFilter([]);}
    else if (typeof status === "string") {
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
            (item: { email: string; _id: string }) => ({
              label: item?.email,
              value: item?._id,
            })
          ) as any[]
        );
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    }
  }
  useEffect(() => {
    getUsers("");
  }, []);

  // ! handle assign ticket owner
  const handleAssignTicketOwner = async (ownerId: string) => {
    if (!edit.isEdit.editForId || !ownerId) return;
    try {
      const response = await assignTicketOwner(edit.isEdit.editForId, ownerId);
      if (response?.status === 200) {
        fetchData();
        setEdit({
          hoverEditCreator: false,
          itemId: "",
          id: "",
          hoverEditAssignee: false,
          isEdit: {},
        });
        getUsers("");
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    }
  };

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
        let response:any;
        if(pathname === "/app/tickets/my"){
          response = await getTickets(
            pagenum,
            process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
            searchQuery,
            AuthState?.userData?._id,
            allocation,
            status ? (Array.isArray(status) ? status : [status]) : filter,
            searchByDate,
            searchByFollowUpDate,
            true
          );
        }
        else response = await getTickets(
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
        errorResponseApiHandler(error as AxiosError);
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

  const updateCreator = async ({ value, ticketId }: { value: string | null; ticketId?: string }) => {

    try {
      if (value && edit.isEdit.editForId) {
        const res = await updateTicketCreator(edit.isEdit.editForId, value);
        if (res.status === 200) {
          fetchData();
          setEdit({
            hoverEditCreator: false,
            itemId: "",
            id: "",
            hoverEditAssignee: false,
            isEdit: {},
          });
        }
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    } finally {
      setIsLoading(false);
      setEdit({
        hoverEditCreator: false,
        itemId: "",
        id: "",
        hoverEditAssignee: false,
        isEdit: {},
      });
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
          response?.data?.data.map((item: { email: string; _id: string }) => ({
            label: item?.email,
            value: item?._id,
          })) as any[]
        );
      } catch (error) {
        errorResponseApiHandler(error as AxiosError);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserAndAnonUsersData();
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ! update ticket status
  const handleTicketStatus = async (ticketId: string, status: string) => {
    try {
      const response = await updateTicketStatus(ticketId, status);
      if (response?.status === 200) {
        fetchData();
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    }
  };

  // Column definitions for the CMS table
  const columns: TableColumn[] = [
    {
      header: "ID",
      key: "_id",
      sortable: true,
      sortOrder: "ascending",
      thClassName: "whitespace-nowrap",
      tdClassName: "whitespace-nowrap",
      render: (item: ITicket) => (
        <div
          className="cursor-pointer"
          onClick={() => {
            router.push(`/app/tickets/${item?._id}`);
          }}
        >
          {item.ticketId}
        </div>
      ),
    },
    {
      header: "Titel",
      key: "title",
      sortable: true,
      sortOrder: "ascending",
      thClassName: "whitespace-nowrap",
      render: (item: ITicket) => (
        <div
          className="cursor-pointer"
          onClick={() => {
            router.push(`/app/tickets/${item?._id}`);
          }}
        >
          {item.title}
        </div>
      ),
    },
    {
      header: "Ersteller",
      key: "creatorId",
      sortable: true,
      sortOrder: "ascending",
      thClassName: "whitespace-wrap",
      render: (item: ITicket) => (
        <div
          onMouseEnter={
            AuthState?.roleData?.roleType !== 3
              ? () =>
                  setEdit({
                    ...edit,
                    hoverEditCreator: true,
                    id: item?._id,
                    hoverEditAssignee: false,
                  })
              : undefined
          }
          onMouseLeave={
            AuthState?.roleData?.roleType !== 3
              ? () =>
                  setEdit({
                    ...edit,
                    hoverEditCreator: false,
                    id: "",
                    hoverEditAssignee: false,
                  })
              : undefined
          }
          className="cursor-pointer relative items-center"
          onClick={(e) => {
            if (edit.isEdit?.editForId === item._id) {
              e.stopPropagation();
            } else {
              router.push(`/app/tickets/${item?._id}`);
            }
          }}
        >
          <span className="pt-4 col-span-5">
            <div className="pr-8">
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  handleClick(e);
                }}
                className="relative"
              >
                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    router.push(`/app/tickets/${item?._id}`);
                  }}
                >
                  {item?.creatorId?.email || item?.deviatedCreatorId?.email || "N/A"}
                </span>
                {edit.hoverEditCreator && item._id === edit.id && edit.id !== edit?.isEdit?.editForId && (
                  <span
                    className={`absolute top-[50%] translate-y-[-50%] right-[-24px]`}
                    onClick={(e) => {
                      setEdit({
                        ...edit,
                        isEdit: { editFor: "creator", editForId: item._id },
                      });
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M5.25 11.8129H2.625C2.50897 11.8129 2.39769 11.7668 2.31564 11.6848C2.23359 11.6027 2.1875 11.4915 2.1875 11.3754V8.93164C2.1875 8.87419 2.19882 8.8173 2.2208 8.76422C2.24279 8.71114 2.27502 8.66291 2.31564 8.62228L8.87814 2.05978C8.96019 1.97773 9.07147 1.93164 9.1875 1.93164C9.30353 1.93164 9.41481 1.97773 9.49686 2.05978L11.9406 4.50356C12.0227 4.58561 12.0688 4.69689 12.0688 4.81292C12.0688 4.92895 12.0227 5.04023 11.9406 5.12228L5.25 11.8129Z"
                        stroke="#D91A32"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path d="M7.4375 3.5L10.5 6.5625" stroke="#D91A32" strokeLinecap="round" strokeLinejoin="round" />
                      <path
                        d="M11.813 11.813H5.25048L2.21582 8.77832"
                        stroke="#D91A32"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                )}
                <Popover placement="bottom-start" anchor={anchor} open={open}>
                  <div ref={creatorRef} onClick={(e) => e.stopPropagation()} className="w-[350px]">
                    <CustomAutoComplete
                      options={
                        searchCreator
                          ? userAndAnonUsers
                          : [
                              {
                                label: AuthState.userData?.email,
                                value: AuthState.userData?._id,
                              },
                            ]
                      }
                      onChange={(e, value: any) => {
                        updateCreator(value);
                        setSearchCreator("");
                        setAnchor(null);
                      }}
                      onInputChange={(e, value: any) => {
                        setSearchCreator(value);
                      }}
                      searchData={setSearchCreator}
                    />
                  </div>
                </Popover>
              </span>
            </div>
          </span>
        </div>
      ),
    },
    {
      header: "Betreuer",
      key: "ownerId",
      sortable: true,
      sortOrder: "ascending",
      thClassName: "whitespace-wrap",
      render: (item: ITicket) => (
        <div
          onMouseEnter={
            AuthState?.roleData?.roleType !== 3
              ? () =>
                  setEdit({
                    ...edit,
                    itemId: item?.ownerId?._id,
                    hoverEditCreator: false,
                    id: item?._id,
                    hoverEditAssignee: true,
                  })
              : undefined
          }
          onMouseLeave={
            AuthState?.roleData?.roleType !== 3
              ? () =>
                  setEdit({
                    ...edit,
                    itemId: "",
                    hoverEditCreator: false,
                    id: "",
                    hoverEditAssignee: false,
                  })
              : undefined
          }
          className="cursor-pointer items-center"
          onClick={(e) => {
            if (edit.isEdit?.editForId === item._id) {
              e.stopPropagation();
            } else {
              router.push(`/app/tickets/${item?._id}`);
            }
          }}
        >
          <span className="pt-4 col-span-5">
            <div className="pr-8">
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  handleAssigneeClick(e);
                }}
                className="relative"
              >
                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    router.push(`/app/tickets/${item?._id}`);
                  }}
                >
                  {item?.ownerId?.email || "N/A"}
                </span>
                {edit.hoverEditAssignee && item?._id === edit.id && edit.id !== edit.isEdit.editForId && (
                  <span
                    className={`absolute top-[50%] translate-y-[-50%] right-[-24px]`}
                    onClick={(e) => {
                      setEdit({
                        ...edit,
                        isEdit: { editFor: "assignee", editForId: item?._id },
                      });
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M5.25 11.8129H2.625C2.50897 11.8129 2.39769 11.7668 2.31564 11.6848C2.23359 11.6027 2.1875 11.4915 2.1875 11.3754V8.93164C2.1875 8.87419 2.19882 8.8173 2.2208 8.76422C2.24279 8.71114 2.27502 8.66291 2.31564 8.62228L8.87814 2.05978C8.96019 1.97773 9.07147 1.93164 9.1875 1.93164C9.30353 1.93164 9.41481 1.97773 9.49686 2.05978L11.9406 4.50356C12.0227 4.58561 12.0688 4.69689 12.0688 4.81292C12.0688 4.92895 12.0227 5.04023 11.9406 5.12228L5.25 11.8129Z"
                        stroke="#D91A32"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path d="M7.4375 3.5L10.5 6.5625" stroke="#D91A32" strokeLinecap="round" strokeLinejoin="round" />
                      <path
                        d="M11.813 11.813H5.25048L2.21582 8.77832"
                        stroke="#D91A32"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                )}

                <Popover placement="bottom-start" anchor={assigneeAnchor} open={assigneeOpen}>
                  <div ref={assigneeRef} onClick={(e) => e.stopPropagation()} className="w-[350px]">
                    <CustomAutoComplete
                      options={
                        searchAssignee
                          ? users
                          : [
                              {
                                label: AuthState.userData?.email,
                                value: AuthState.userData?._id,
                              },
                            ]
                      }
                      onInputChange={(e, value: any) => {
                        setSearchAssignee(value);
                      }}
                      onChange={(e, value: any) => {
                        handleAssignTicketOwner(value?.value);
                        setSearchAssignee("");
                        setAssigneeAnchor(null);
                      }}
                      searchData={setSearchAssignee}
                    />
                  </div>
                </Popover>
              </span>
            </div>
          </span>
        </div>
      ),
    },
    {
      header: "STATUS",
      key: "status",
      thClassName: "whitespace-nowrap",
      render: (item: ITicket) =>
        AuthState?.roleData?.roleType === 3 ? (
          <div
            className="cursor-pointer capitalize"
            onClick={() => {
              router.push(`/app/tickets/${item?._id}`);
            }}
          >
            {item.status?.replace(/_/g, " ")}
          </div>
        ) : (
          <PrimaryDropdownSelect
            label="Status"
            value={item?.status}
            bgColor={themeColors.SecondaryBtnColor}
            textColor={themeColors.SecondaryBtnTxtColor}
            secondaryButton={{
              paddingLeft: "12px !important",
              paddingRight: "28px !important",
              paddingVertical: "4px",
              fontSize: "14px",
              iconColor: themeColors.SecondaryBtnTxtColor,
            }}
            onChange={(e) => {
              handleTicketStatus(item?._id, e.target.value);
            }}
            options={[
              { label: "Open", value: "open" },
              { label: "In Progress", value: "in_progress" },
              { label: "Follow Up", value: "follow_up" },
              { label: "Archived", value: "archived" },
              { label: "Closed", value: "closed" },
              { label: "Discussion", value: "discussion" },
            ]}
          />
        ),
    },
    {
      header: "CREATED AT",
      key: "createdAt",
      thClassName: "whitespace-nowrap",
      tdClassName: "whitespace-nowrap",
      render: (item: ITicket) => (
        <div
          className="cursor-pointer"
          onClick={() => {
            router.push(`/app/tickets/${item?._id}`);
          }}
        >
          {new Intl.DateTimeFormat("de-DE", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            // hour: "2-digit",
            // minute: "2-digit",
            // hour12: false,
          }).format(new Date(item.createdAt))}
        </div>
      ),
    },
    {
      header: "FOLLOW-UP DATE",
      key: "followUpDate",
      thClassName: "whitespace-nowrap",
      tdClassName: "whitespace-nowrap",
      render: (item: ITicket) => (
        <div
          className="cursor-pointer"
          onClick={() => {
            router.push(`/app/tickets/${item?._id}`);
          }}
        >
          {
            // Assuming item.followUpDate is in "YYYY-MM-DD" format
            item.followUpDate ? (
              (() => {
                // Split the date string to avoid timezone issues
                const dateParts = item.followUpDate.split("-");
                const date = new Date(
                  Date.UTC(
                    parseInt(dateParts[0]),
                    parseInt(dateParts[1]) - 1, // Month is zero-indexed in JavaScript Date
                    parseInt(dateParts[2])
                  )
                );
                return new Intl.DateTimeFormat("de-DE", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                }).format(date);
              })()
            ) : (
              <span>No Date Set</span>
            )
          }
        </div>
      ),
    },
  ];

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

  useEffect(() => {
    const isAlreadyExist = filterOptions.some((d) => d === deleteFilter);
    if (isAlreadyExist) {
      setFilterOptions(filterOptions.filter((d) => d !== deleteFilter));
    }
  }, [deleteFilter]);

  const handleDeleteFilterOptions = (value: string) => {
    const isExitOnAlocationDropdownData = allocationDropdownData.some(
      (d) => d.value === value
    );
    const isExitOnStatusDropdownData = statusDropDownData.some(
      (d) => d.value === value
    );
    const isExitOnDateRange = value.includes("Erstellt");
    const isExitOnFollowUpDateRange = value.includes("Wiedervorlage");
    const isExistOnPerson = userAndAnonUsers?.some(
      (d: { label: string }) => d.label === value
    );

    if (isExitOnAlocationDropdownData) {
      setAllocation("");
    } else if (isExitOnStatusDropdownData) {
      const existingStatusData = filter.filter((d) => d !== value);
      setFilter(existingStatusData);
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
      <Breadcrumbs breadcrumbs={[{ href: "tickets", text: "Tickets" }]} />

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
            secondaryTextInput
            secondaryTextInputProps={{
              backgroundColor: themeColors.PrimaryBtnTxtColor,
              border: `1px solid ${themeColors.colorD6D8DC}`,
            }}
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
            value={allocation}
            secondaryButton={{ paddingVertical: "12px" }}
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
          <DropdownMultiSelect
            secondaryDropdownMulti
            secondaryDropdownMultiProps={{
              backgroundColor: "rgba(217, 26, 50, 0.1)",
              textColor: themeColors.colorD91A32,
            }}
            label="Status"
            value={filter || ""}
            onChange={(e) => {
              const { value } = e.target;
              const deletedPrevioiusData = filterOptions.filter(
                (item) =>
                  !statusDropDownData.some(
                    (d: { value: string }) => d.value === item
                  )
              );
              setFilterOptions([...deletedPrevioiusData, ...value]);

              setFilter(typeof value === "string" ? value.split(",") : value);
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
                <div className="absolute top-[107%] left-0 w-full md:w-[350px] z-10 bg-white">
                  <CustomAutoComplete
                    options={
                      searchPerson
                        ? userAndAnonUsers
                        : [
                            {
                              label: AuthState.userData?.email,
                              value: AuthState.userData?._id,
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
              label="Erstelldatum"
              name="Suche"
              onDateChange={handleDateChange}
              value={searchByDate}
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
      <div className="mt-8 w-full overflow-x-auto">
        <Table columns={columns} data={ticketList} nonOverflow={true} />
      </div>
    </>
  );
}
