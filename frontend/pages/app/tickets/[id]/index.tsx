import Dropdown from "@blueprint/frontend/components/dropdown/dropdown";
import { DeleteIcon, EditIcon } from "@blueprint/frontend/components/icons/icons";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { Autocomplete } from "@mui/material";
import { ITicket } from "@shared/interfaces/ticketinterface";
import { AxiosError } from "axios";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";
import { themeColors } from "constants/colorCodes";
import { AuthContext } from "context/auth.context";
import { useRouter } from "next/router";
import { Fragment, useCallback, useContext, useEffect, useState } from "react";
import { assignTicketOwner, deleteTicketTimekeeping, getTicketById, getTicketOwners, getTicketTimeKeepings, updateFollowUpDate, updateTicketStatus } from "services/ticket/ticketService";
import TicketMessages from "views/ticket/messages";
import Notes from "views/ticket/notes";
import { msToHours } from "@shared/utils/timeConversion";
import TablePagination from "@blueprint/frontend/components/tablePagination/tablePagination";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import TimeKeepingForm from "views/ticket/timeKeepingForm";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import DeviatorInformationForm from "views/ticket/deviatorInformationForm";
import CategoryBox from "views/ticket/categoryBox";
import ClassificationBox from "views/ticket/classificationBox";

function Ticket() {
  const { state: AuthState } = useContext(AuthContext) || {
    state: { roleData: null }, // Initialize roleData with null
  };

  const router = useRouter();
  const { id } = router.query;
  const [ticket, setTicket] = useState<Omit<ITicket, 'creatorId'> | null>(null);
  const [tab, setTab] = useState("messages");
  const [users, setUsers] = useState<{label: string, value: string}[]>([]);
  const [isAssign, setAssign] = useState(false);
  const [isDeviator, setDeviator] = useState(false);
  const [isTimeKeeping, setTimeKeeping] = useState(false);
  const [timeKeepings, setTimeKeepings] = useState<{ _id: string, description: string, timeMs: number }[]>([]);
  const [page, setPage] = useState({ pagenum: 1, total: 0 });
  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // ! get users
  async function getUsers(search: string) {
    try {
      // Fetch page data using service function.
      const response = await getTicketOwners(search as string);
      
      if (response?.status === 200) {
        setUsers(response?.data?.data?.list?.map((item : {email: string, _id: string}) => ({label: item?.email, value: item?._id})) as any[]);
      }
    } catch (error) {
      // Handle any errors with the errorResponseApiHandler.
      errorResponseApiHandler(error as AxiosError);
    }
  }
  useEffect(() => {
    getUsers("")
  }, [])

  // ! get timeKeeping


  /**
   * Fetches CMS list data with pagination and search query.
   * @param {number} pagenum - The page number to fetch.
   */
  const fetchTicketTimeKeepings = useCallback(async (pagenum: number = 1) => {
    if (!ticket) return;
    try {      
      const response = await getTicketTimeKeepings(
        ticket?._id,
        pagenum,
        process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
      );
      const responseData = response?.data?.data;
      console.log({responseData});

      if (response?.status === 200) {        
        setTimeKeepings(responseData?.list);
        setPage({
          pagenum: responseData?.page,
          total: responseData?.totalCount,
        });
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    }
  }, [ticket?._id]);

  useEffect(() => {
    fetchTicketTimeKeepings();
  }, [fetchTicketTimeKeepings]);
  /**
   * Fetches page data by ID and updates CMS context state.
   * Handles error responses with errorResponseApiHandler.
   */
  async function fetchData() {
    try {
      // Fetch page data using service function.
      const response = await getTicketById(id as string);

      if (response?.status === 200) {
        setTicket(response?.data?.data as ITicket);
      }
    } catch (error) {
      // Handle any errors with the errorResponseApiHandler.
      errorResponseApiHandler(error as AxiosError);
    }
  }

  useEffect(() => {
    // Fetch data when pageId changes.
    if (id) {
      fetchData();
    }
  }, [id]);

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
  }

  // ! update follow up date
  const handleFollowUpDate = async (ticketId: string, followUpDate: string) => {
    try {
      const response = await updateFollowUpDate(ticketId, followUpDate);
      if (response?.status === 200) {
        fetchData();
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    }
  }

  // ! handle assign ticket owner
  const handleAssignTicketOwner = async (ownerId: string) => {
    if (!ticket) return;
    try {
      const response = await assignTicketOwner(ticket?._id, ownerId);
      if (response?.status === 200) {
        fetchData();
        setAssign(false);
        getUsers('');
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    }
  }

  const closeModel = () => {
    setOpen(false);
    setDeleteId(null);
  };

  const agreeModel = async () => {
    if (!deleteId) return;
    try {
      const response = await deleteTicketTimekeeping(deleteId);
      if (response?.status === 200) {
        setOpen(false);
        setDeleteId(null);
        fetchTicketTimeKeepings();
        toast.custom(<Toast message={response?.data?.message} />);
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    }
  };
    
  return (
    <PrivateRoute
      allowedRoles={
        [1, 2, 3] /* Admin, super admin and User role can access this route */
      }
    >
      <AdminLayout>
        <Breadcrumbs breadcrumbs={[{ href: "/tickets", text: "Tickets" }, {  text: ticket?.ticketId }]} />
        {/* Title for the ticket page */}
        <div className="flex flex-wrap gap-4 justify-between items-center xs:mb-4 sm:mb-7">
          <p
            className={`font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts flex-1`}
          >
            {ticket?.title}
          </p>
          {/* <div className="text-right text-sm">
            <p className="capitalize">Status: {ticket?.status?.replace(/_/g, ' ')}</p>
            {
              ticket?.createdAt && <span className="whitespace-nowrap">
                {new Intl.DateTimeFormat('de-DE', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                  hour12: false,
                }).format(new Date(ticket?.createdAt))}
              </span>
            }
          </div> */}
        </div>
          <div className="mb-4">
            <ul className="flex text-sm">
              <li className="p-2 border-b cursor-pointer"
                onClick={()=> setTab('messages')}
                style={tab === 'messages' ? {color:  themeColors.colorD91A32, borderColor: themeColors.colorD91A32}: {}}
              >
                  Messages
              </li>
              { AuthState?.roleData?.roleType !== 3 && <li className="p-2 border-b cursor-pointer"
                onClick={()=> setTab('notes')}
                style={tab === 'notes' ? {color:  themeColors.colorD91A32, borderColor: themeColors.colorD91A32}: {}}
              >
                  Notes
              </li>}
            </ul>
          </div>
          <div className="flex gap-4 flex-col-reverse lg:flex-row">
            <div className="flex-1">
              {tab === 'messages' && <TicketMessages ticket={ticket} id={ticket?._id} />}
              {tab === 'notes' && AuthState?.roleData?.roleType !== 3 && <Notes id={ticket?._id} />}
            </div>
            <div className="lg:min-w-[250px] lg:max-w-[250px]">
              <div className="border">
                {AuthState?.roleData?.roleType === 3 ? <>
                  <div className="px-4 py-2" style={{backgroundColor: themeColors.colorD6D8DC}}>Status & Follow Up</div>
                  <div className="p-4 space-y-2">
                    <p className="capitalize">Status: {ticket?.status?.replace(/_/g, ' ')}</p>
                    {ticket?.status === 'follow_up' && ticket?.followUpDate && <p className="capitalize">Follow Up: {new Intl.DateTimeFormat('de-DE', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                      hour12: false,
                    }).format(new Date(ticket?.followUpDate || new Date()))}</p>}
                  </div>
                </> : <>
                  <div className="px-4 py-2" style={{backgroundColor: themeColors.colorD6D8DC}}>Status & Follow Up</div>
                  <div className="px-4 py-2">
                    <Dropdown
                      label="Status"
                      fullWidth
                      select={true}
                      value={ticket?.status}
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
                        handleTicketStatus(ticket?._id as string, e.target.value);
                      }}
                      options={[
                        { label: "Open", value: "open" },
                        { label: "In Progress", value: "in_progress" },
                        { label: "Follow Up", value: "follow_up" },
                        { label: "Archived", value: "archived" },
                        { label: "Closed", value: "closed" },
                      ]}
                    />
                    {ticket?.status === 'follow_up' && (<TextInput
                      label="Follow Up"
                      datatype="datetime-local"
                      type="datetime-local"
                      fullWidth
                      InputLabelProps={{
                        shrink: true,
                        className: "!ml-1",
                      }}
                      value={ticket?.followUpDate}
                      onChange={(e) => {
                        handleFollowUpDate(ticket?._id as string, e.target.value);
                      }}
                    />)}
                  </div>
                  <div className="px-4 py-2 flex justify-between items-center" style={{backgroundColor: themeColors.colorD6D8DC}}>
                    <span>Assigned To</span>
                    {AuthState?.roleData?.roleType !== 3 && <span>
                      <EditIcon color={themeColors.colorD91A32} className="w-4" cursor='pointer' onClick={() => setAssign(!isAssign)} />
                    </span>}
                  </div>
                  {ticket?.ownerId && <div className="pl-2 pr-4 py-2 flex gap-1 items-center">
                    <svg className="flex-shrink-0" width="42" height="42" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10 18C14.1421 18 17.5 14.6421 17.5 10.5C17.5 6.35786 14.1421 3 10 3C5.85786 3 2.5 6.35786 2.5 10.5C2.5 14.6421 5.85786 18 10 18Z" stroke="#707070" strokeLinecap="round" strokeLinejoin="round"></path>
                      <path d="M10 13C11.7259 13 13.125 11.6009 13.125 9.875C13.125 8.14911 11.7259 6.75 10 6.75C8.27411 6.75 6.875 8.14911 6.875 9.875C6.875 11.6009 8.27411 13 10 13Z" stroke="#707070" strokeLinecap="round" strokeLinejoin="round"></path>
                      <path d="M4.98438 16.0761C5.45516 15.1505 6.17291 14.3732 7.05815 13.8303C7.94339 13.2874 8.9616 13 10.0001 13C11.0385 13 12.0567 13.2874 12.942 13.8303C13.8272 14.3732 14.545 15.1505 15.0158 16.0761" stroke="#707070" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                    <div className="flex-1">
                      <h6 className="font-bold text-sm flex justify-between gap-x-3">
                        <span className="whitespace-nowrap text-ellipsis overflow-hidden w-full block">{ticket?.ownerId?.email}</span>
                      </h6>
                      <p className="text-xs">
                        {ticket?.ownerId?.userRole === 1 ? "Super Admin" : ticket?.ownerId?.userRole === 2 ? "Admin" : "User"}
                      </p>
                    </div>
                  </div>}
                </>
                }
                <CategoryBox ticket={ticket} fetchTicketData={fetchData} />
                {ticket?.deviatedCreatorId && (
                  <>
                    <div className="px-4 py-2 flex justify-between items-center" style={{backgroundColor: themeColors.colorD6D8DC}}>
                      <span>Deviator User</span>
                      {AuthState?.roleData?.roleType !== 3 && (
                          <EditIcon color={themeColors.colorD91A32} className="w-4" cursor='pointer' onClick={() => {
                            setDeviator(!isDeviator)
                          }} />
                      )}
                    </div>
                    <div className="px-4 py-2 text-sm">
                      <p>Email: {ticket?.deviatedCreatorId?.email}</p>
                      <p>Tel: {ticket?.deviatedCreatorId?.tel}</p>
                    </div>
                    {
                      isDeviator && <DeviatorInformationForm ticket={ticket} fetchData={fetchData} setDeviator={setDeviator} />
                    }
                  </>
                )}
                {AuthState?.roleData?.roleType !== 3 && <>
                    <div className="px-4 py-2 flex justify-between items-center" style={{backgroundColor: themeColors.colorD6D8DC}}>
                      <span>Time Keepings</span>
                      {AuthState?.roleData?.roleType !== 3 && <span>
                        <EditIcon color={themeColors.colorD91A32} className="w-4" cursor='pointer' onClick={() => setTimeKeeping(!isTimeKeeping)} />
                      </span>}
                    </div>
                    <ul className="px-4">
                      {timeKeepings?.map(timeKeeping => <Fragment key={timeKeeping?._id}>
                        {deleteId === timeKeeping?._id && open ?
                          <div className="border-b pb-2 my-2">
                            <div className={`interFonts text-color0E0E0E text-sm font-bold mb-1`}>
                              Are you sure?
                            </div>
                            <div className={`interFonts text-color707070 text-xs font-normal`}>
                              Are you sure you want to delete this note?
                            </div>
                            <div className="pt-2 flex flex-wrap gap-x-3">
                              <ButtonSecondary type="button" classes="text-xs !px-2 !py-1 !h-[24px]" text="Cancel" onClick={closeModel} />
                              <ButtonPrimary type="button" classes="text-xs !px-2 !py-1 !h-[24px]" text="Delete" onClick={agreeModel} />
                            </div>
                          </div>
                        : <li className="my-2 border-b pb-2">
                          <h6 className="font-bold text-sm">{timeKeeping?.description}</h6>
                          <p className="text-xs">{msToHours(timeKeeping?.timeMs)}</p>
                          <div className="flex justify-end gap-x-2">
                            <DeleteIcon color={themeColors.colorD91A32} className="w-4" cursor='pointer' onClick={() => {
                              setOpen(true);
                              setDeleteId(timeKeeping?._id);
                            }} />
                          </div>
                        </li>}
                      </Fragment>)}
                    </ul>
                    {page?.total > 0 && (
                      <div className="grid grid-cols-1 lg:grid-cols-1">
                        <TablePagination
                          count={page?.total || 0}
                          page={(page?.pagenum || 1) - 1}
                          rowsPerPage={parseInt(process.env.NEXT_PUBLIC_PAGINATION_LIMIT || "10")}
                          onPageChange={(newPage) => fetchTicketTimeKeepings(newPage)}
                        />
                      </div>
                    )}
                    {isTimeKeeping && <TimeKeepingForm ticket={ticket as ITicket} fetchData={fetchTicketTimeKeepings} />}
                  </>
                }
                <ClassificationBox ticket={ticket} fetchTicketData={fetchData} />
              </div>
            </div>
          </div>
      </AdminLayout>
    </PrivateRoute>
  );
}

export default Ticket;
