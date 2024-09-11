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
import { deleteTicketTimekeeping, getTicketById, getTicketOwners, getTicketTimeKeepings, updateFollowUpDate, updateTicketStatus } from "services/ticket/ticketService";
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
import AssignToBox from "views/ticket/assignToBox";
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm";
import KontakDatenForm from "views/userSettings/kontakDaten";
import { UserSettingValues } from "@blueprint/shared/interfaces/userInterface";
import fileToBase64 from "@shared/utils/fileToBase64";
import { updateUserDetailsService } from "@blueprint/frontend/services/user/userService";
import { getByIdService } from "services/user/userService";
function Ticket() {
  const { state: AuthState, dispatch: AuthDispatch } = useContext(AuthContext) || {
    state: { userData: { email: "" } },
    dispatch: () => { },
  };
  type TimeKeeping = {
    _id: string;
    description: string;
    timeMs: number;
    userId: {
      _id: string;
      email: string;
      userRole: number;
      roleId: string;
    };
    // createdAt: string;
    // updatedAt: string;
  };
  const router = useRouter();
  const { id } = router.query;
  const [ticket, setTicket] = useState<ITicket | null>(null);
  const [tab, setTab] = useState("messages");
  const [isAssign, setAssign] = useState(false);
  const [isDeviator, setDeviator] = useState(false);
  const [isTimeKeeping, setTimeKeeping] = useState(false);
  const [timeKeepings, setTimeKeepings] = useState<TimeKeeping[]>([]);
  const [page, setPage] = useState({ pagenum: 1, total: 0 });
  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [zahlungsmethode, setZahlungsmethode] = useState<string>("");
  const [creatorDetails, setCreatorDetails] = useState(null)

  // ===================== I will work here tomorrow ===================
  async function fetchUserDetailsData(creatorId: string) {
    try {
      // Fetch page data using service function.
      const response = await getByIdService({ id: creatorId });
      if (response?.status === 200) {
        setCreatorDetails(response?.data?.data) 
      }

    } catch (error) {
      // Handle any errors with the errorResponseApiHandler.
      errorResponseApiHandler(error as AxiosError, router);
    }
  }

  useEffect(() => {
    // Fetch data when pageId changes.
    if (ticket?.creatorId?._id) {
      fetchUserDetailsData(ticket?.creatorId?._id);
    }
  }, [ticket?.creatorId?._id, router]);

  // ===================== I will work here tomorrow ===================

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

  const userData = creatorDetails ? creatorDetails : AuthState?.userData as UserSettingValues;

  // Handles form submission for updating user settings.
  const onSubmit = async (data: UserSettingValues) => {
    try {
      // Convert logo file to base64 if it's a file object
      let base64MetaPicture: File[] | null | undefined | string = userData?.logo;
      if (typeof data?.logo === "object" && data?.logo !== null) {
        base64MetaPicture = await fileToBase64(data?.logo && data?.logo[0]);
      }

      // Update data with new values
      data.logo = base64MetaPicture;
      data._id = userData?._id;
      data.zahlungsmethode = zahlungsmethode;
      data.primärfarbe = data.primärfarbe ? `#${data.primärfarbe}` : null;
      delete data?.confirmPassword;
      delete data?.tfaEnabled;
      delete data?.email;

      // Send the updated data to the server
      let response = await updateUserDetailsService(data);

      if (response?.status === 200) {
        toast.custom(<Toast message={response?.data?.message} />);
        router.push(`/app/tickets/${id}`);
      }
    } catch (error) {
      // Handle and display errors
      errorResponseApiHandler(error as AxiosError, router);
    }
  };

  return (
    <PrivateRoute
      allowedRoles={
        [1, 2, 3] /* Admin, super admin and User role can access this route */
      }
    >
      <AdminLayout>
        <Breadcrumbs breadcrumbs={[{ href: "/tickets", text: "Tickets" }, { text: ticket?.ticketId }]} />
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
        <div className="mb-4 flex items-center gap-4 flex-col-reverse lg:flex-row">
          <div className="flex-1">
          <ul className="flex text-sm">
            <li className="p-2 border-b cursor-pointer"
              onClick={() => setTab('messages')}
              style={tab === 'messages' ? { color: themeColors.colorD91A32, borderColor: themeColors.colorD91A32 } : {}}
            >
              Messages
            </li>
            {AuthState?.roleData?.roleType !== 3 && <li className="p-2 border-b cursor-pointer"
              onClick={() => setTab('notes')}
              style={tab === 'notes' ? { color: themeColors.colorD91A32, borderColor: themeColors.colorD91A32 } : {}}
            >
              Notes
            </li>}
            {AuthState?.roleData?.roleType !== 3 && ticket?.creatorId?._id && <li className="p-2 border-b cursor-pointer"
              onClick={() => setTab('users')}
              style={tab === 'users' ? { color: themeColors.colorD91A32, borderColor: themeColors.colorD91A32 } : {}}
            >
              Nutzer
            </li>}
            {AuthState?.roleData?.roleType !== 3 && <li className="p-2 border-b cursor-pointer"
              onClick={() => setTab('internal-comment')}
              style={tab === 'internal-comment' ? { color: themeColors.colorD91A32, borderColor: themeColors.colorD91A32 } : {}}
            >
              Interne Kommentare
            </li>}
          </ul>
          </div>
          <div className="lg:min-w-[250px] lg:max-w-[250px]">
            <div className="flex justify-end">
            <button className="flex space-x-1 items-center">
              <span>
                <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10.75 11.751L16 16.9996L21.25 11.751" stroke={themeColors.colorD91A32} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M16 3L16 16.9963" stroke={themeColors.colorD91A32} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M27 17V24C27 24.2652 26.8946 24.5196 26.7071 24.7071C26.5196 24.8946 26.2652 25 26 25L6 25C5.73478 25 5.48043 24.8946 5.29289 24.7071C5.10536 24.5196 5 24.2652 5 24V17" stroke={themeColors.colorD91A32} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <span className={"text-sm font-semibold text-colorD91A32"}>Ticket exportieren</span>
            </button>
            </div>
          </div>
        </div>
        <div className="flex gap-4 flex-col-reverse lg:flex-row">
          <div className="flex-1">
            {tab === 'messages' && <TicketMessages ticket={ticket} id={ticket?._id} />}
            {tab === 'notes' && AuthState?.roleData?.roleType !== 3 && <Notes id={ticket?._id} />}
            {tab === 'users' && AuthState?.roleData?.roleType !== 3 &&
              (<HookFormProvider onSubmit={onSubmit}>
                <KontakDatenForm noteAvailability creatorDetails={creatorDetails} zahlungsmethode={zahlungsmethode} setZahlungsmethode={setZahlungsmethode} />
              </HookFormProvider>)}
            {tab === 'internal-comment' && <TicketMessages isInternalComments={true} ticket={ticket} id={ticket?._id} />}
          </div>
          <div className="lg:min-w-[250px] lg:max-w-[250px]">
            <div className="border">
              {AuthState?.roleData?.roleType === 3 ? <>
                <div className="px-4 py-2" style={{ backgroundColor: themeColors.colorD6D8DC }}>Status & Follow Up</div>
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
                <div className="px-4 py-2" style={{ backgroundColor: themeColors.colorD6D8DC }}>Status & Follow Up</div>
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
                    datatype="date"
                    type="date"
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
                <AssignToBox ticket={ticket} fetchData={fetchData} />
              </>
              }
              <CategoryBox ticket={ticket} fetchTicketData={fetchData} />
              {ticket?.deviatedCreatorId && (
                <>
                  <div className="px-4 py-2 flex justify-between items-center" style={{ backgroundColor: themeColors.colorD6D8DC }}>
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
                <div className="px-4 py-2 flex justify-between items-center" style={{ backgroundColor: themeColors.colorD6D8DC }}>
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
                        <span className="font-semibold text-xs">Creator:</span>
                        <span className="text-xs">{timeKeeping?.userId?.email}</span>
                        <div>
                          <span className="font-semibold text-xs">Duration:</span>
                          <span className="text-xs">{msToHours(timeKeeping?.timeMs)}</span>
                        </div>
                        <div className="flex justify-end gap-x-2">
                          <DeleteIcon color={themeColors.colorD91A32} className="w-4" cursor='pointer'
                            onClick={() => {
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
