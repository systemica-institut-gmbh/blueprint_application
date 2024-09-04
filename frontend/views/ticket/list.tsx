import { DeleteIcon } from "@blueprint/frontend/components/icons/icons";
import Table from "@blueprint/frontend/components/table/table";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { AxiosError } from "axios";
import { themeColors } from "constants/colorCodes";
import { useRouter } from "next/router";
import { useCallback, useContext, useEffect, useState } from "react";
import { getTickets, updateTicketStatus } from "services/ticket/ticketService";
import { ITicket } from "@shared/interfaces/ticketinterface";
import TablePagination from "@blueprint/frontend/components/tablePagination/tablePagination";
import Dropdown from "@blueprint/frontend/components/dropdown/dropdown";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { AuthContext } from "context/auth.context";
import AutoCompleteChip from "@blueprint/frontend/components/autoComplete/autoCompleteChip";
import MultiSelector from "@blueprint/frontend/components/multiSelector/multiSelector";
import DropdownMultiSelect from "@blueprint/frontend/components/dropdown/dropdownMulti";
import { SelectChangeEvent } from '@mui/material/Select';
export default function TicketList() {
  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: null, roleData: null }, // Initialize roleData with null
  };
  const [filter, setFilter] = useState<string[]>([]);
  const [ticketList, setTicketList] = useState<ITicket[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [page, setPage] = useState({ pagenum: 1, total: 0 });
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false); // Track loading state
  const [hasMore, setHasMore] = useState(true);
    const { status } = router.query;
  // Destructure user data from the authentication state
  const userData=AuthState?.userData;
  //const _id=userData?._id;
  // const { _id } = AuthState?.userData as {
  //   _id: string;
  // };

  const { pathname } = useRouter();
  /**
   * Fetches CMS list data with pagination and search query.
   * @param {number} pagenum - The page number to fetch.
   */
  const fetchData = useCallback(
    async (pagenum: number = 1,scrolled:boolean =false) => {
      try {
        setIsLoading(true);
        const _id = AuthState?.userData?._id;
        if (!_id) return;
        const response = await getTickets(
          pagenum,
          process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
          searchQuery,
          filter
        );
        let responseList;
        const responseData=response?.data?.data;
        if (pathname === '/app/tickets/my'){
            if(status==="open"){responseList = response?.data?.data?.list?.filter(ticket => ticket?.status==="open" && ticket?.ownerId?._id === _id);}
            else if(status==="inProgress"){responseList = response?.data?.data?.list?.filter(ticket => ticket?.status==="in_progress" && ticket?.ownerId?._id === _id);}
            else if(status==="followUp"){responseList = response?.data?.data?.list?.filter(ticket => ticket?.status==="follow_up" && ticket?.ownerId?._id === _id);}
          else responseList = response?.data?.data?.list?.filter(ticket => ticket?.ownerId?._id === _id);
        }
        else if(pathname === '/app/tickets'){
            if(status==="open"){responseList = response?.data?.data?.list?.filter(ticket => ticket?.status==="open");}
            else if(status==="inProgress"){responseList = response?.data?.data?.list?.filter(ticket => ticket?.status==="in_progress");}
            else if(status==="followUp"){responseList = response?.data?.data?.list?.filter(ticket => ticket?.status==="follow_up");}
            else responseList = response?.data?.data?.list;
        }
          else responseList = response?.data?.data?.list;

        if (response?.status === 200) {
          if(scrolled) setTicketList((prev) => [...prev, ...responseList]);
         else  setTicketList(responseList);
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
        scrolled=false;
      }
    },
    [AuthState?.userData?._id,searchQuery, filter,status]
  );
  const handleScroll = () => {
    const { scrollHeight, scrollTop, clientHeight } = document.documentElement;
    if (hasMore && !isLoading && scrollTop + clientHeight >= scrollHeight) {
      fetchData(page.pagenum + 1,true); // Fetch next page on scroll end
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hasMore, isLoading]);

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
  const columns = [
    {
      header: "ID",
      key: "id",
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
      key: "titel",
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
      header: "CREATOR",
      key: "creator",
      thClassName: "whitespace-nowrap",
      render: (item: ITicket) => (
        <div
          className="cursor-pointer"
          onClick={() => {
            router.push(`/app/tickets/${item?._id}`);
          }}
        >
          {item.replyEmail || "N/A"}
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
          <Dropdown
            label="Status"
            fullWidth
            select={true}
            value={item?.status}
            // SelectProps={{
            //   native: false,
            //   renderValue: (selected) => (selected === "true" ? "Ja" : "Nein"),
            // }}
            // register={register("anrede", {
            //   required: themeMessages.RequiredField,
            // })}
            // error={!!errors.anrede}
            // errorMessage={errors?.anrede?.message as string}
            onChange={(e) => {
              handleTicketStatus(item?._id, e.target.value);
            }}
            options={[
              { label: "Open", value: "open" },
              { label: "In Progress", value: "in_progress" },
              { label: "Follow Up", value: "follow_up" },
              { label: "Archived", value: "archived" },
              { label: "Closed", value: "closed" },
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
                    const dateParts = item.followUpDate.split('-');
                    const date = new Date(Date.UTC(
                        parseInt(dateParts[0]),
                        parseInt(dateParts[1]) - 1, // Month is zero-indexed in JavaScript Date
                        parseInt(dateParts[2])
                    ));
                    return new Intl.DateTimeFormat("de-DE", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric"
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
  return (
    <>
      <Breadcrumbs breadcrumbs={[{ href: "/tickets", text: "Tickets" }]} />
      {/* Title for the ticket page */}
      <div className="flex items-center justify-between pb-3">
        <p
          className={`font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts`}
        >
          Webadmin
        </p>
        <div className="xs:hidden sm:block">
          <TextInput
            type="text"
            label="Suche"
            name="Suche"
            value={searchQuery || ""}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
      <div className="xs:block sm:hidden mt-4 mb-2">
        <TextInput
          type="text"
          label="Suche"
          name="Suche"
          value={searchQuery || ""}
          onChange={(e) => setSearchQuery(e.target.value)}
          fullWidth
        />
      </div>
      {page?.total >= 0 && (
        <div className="flex justify-between items-center gap-4 whitespace-nowrap">
          {/* <AutoCompleteChip
            label="Status"
            name="status"
            options={["open", "in_progress", "follow_up", "archived", "closed"]}
            value={filter}
            onChange={(_, newInputValue) => {
              setFilter(newInputValue);
            }}
          /> */}
            {(status!=="open" && status!=="inProgress" && status!=="followUp") &&
          <DropdownMultiSelect
              label="Status"
              value={filter || ""}
              className="w-1/12"
              onChange={(e) => {
                const { value } = e.target;
                setFilter(typeof value === "string" ? value.split(",") : value)
              }}
              options={[{value:"open", label:"open"}, {value:"in_progress", label:"in_progress"}, {value:"follow_up", label:"follow_up"},{value:"archived", label:"archived"},{value:"closed", label:"closed"}]}
              multiple
          />}
          <div className="grid grid-cols-1 lg:grid-cols-1 mb-[-15px]">
            {/*<TablePagination*/}
            {/*  count={page?.total || 0}*/}
            {/*  page={(page?.pagenum || 1) - 1}*/}
            {/*  rowsPerPage={parseInt(process.env.NEXT_PUBLIC_PAGINATION_LIMIT || "10")}*/}
            {/*  onPageChange={(newPage) => fetchData(newPage)}*/}
            {/*  />*/}
          </div>
        </div>
      )}
      <Table columns={columns} data={ticketList} sortable={true} sortOrder="ascending"/>
    </>
  );
}
