import Dropdown from "@blueprint/frontend/components/dropdown/dropdown";
import {DeleteIcon, EditIcon, LogoutIcon, PencilIcon} from "@blueprint/frontend/components/icons/icons";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { ITicket } from "@shared/interfaces/ticketinterface";
import { AxiosError } from "axios";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";
import { themeColors } from "constants/colorCodes";
import { AuthContext } from "context/auth.context";
import { useRouter } from "next/router";
import { Fragment, useCallback, useContext, useEffect, useRef, useState } from "react";
import { assignTicketOwner, deleteTicketTimekeeping, getTicketById, getTicketCategories, getTicketOwners, getTicketTimeKeepings, updateCategory, updateFollowUpDate, updateTicketCreator, updateTicketId, updateTickeTitle, updateTicketStatus, updateTicketTimekeeping } from "services/ticket/ticketService";
import TicketMessages from "views/ticket/messages";
import Notes from "views/ticket/notes";
import { convertToMilliseconds, msToHours } from "@shared/utils/timeConversion";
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
import { getAllUserAndAnonUsers, getByIdService } from "services/user/userService";
import Box from "views/ticket/box";
import ButtonDashed from "@blueprint/frontend/components/button/buttonDashed";
import AutocompleteInput from "@blueprint/frontend/components/autoComplete/autocomplete";
import ButtonIcon from "@blueprint/frontend/components/button/buttonIcon";
import TimeInput from "@blueprint/frontend/components/timeInput/timeInput";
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
    updatedAt: string;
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
  const [creatorDetails, setCreatorDetails] = useState(null);
  const [editOrDelete, setEditOrDelete] = useState<{from: string; timeKeepingId?: string | undefined, action: string}>({from: "", action:""})
  const [userAndAnonUsers, setUserAndAnonUsers] = useState<string[]>([]);
  const [users, setUsers] = useState<{ label: string, value: string }[]>([]);
  const [search, setSearch] = useState('');
  const [categories, setCategories] = useState<{ label: string, value: string }[]>([]);
  const [isCategory, setCategory] = useState(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [ticketId, setTicketId] = useState("");
  const [timeKeepingDescription,setTimeKeepingDescription] = useState("")
  const [timeKeepingHour,setTimeKeepingHour] = useState<number | null>(null);
  const [ticketTitle, setTicketTitle] = useState("");
  const [titleHover, setTitleHover] = useState(false);
  const ticketTitleRef = useRef<HTMLDivElement | null>(null);

  const updateNewTicketTitle = async () =>{
    try {
      if (ticketTitle) {
        const res = await updateTickeTitle(ticket?._id!, ticketTitle)
        if (res.status === 200) {
          fetchData()
        }
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    } finally {
      setEditOrDelete({ from: "",  action: "" })
    }
  }

  // Handle outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ticketTitleRef.current && !ticketTitleRef.current.contains(event.target as Node)) {
        updateNewTicketTitle()
      }
    };

    // Add event listener for clicks
    document.addEventListener('mousedown', handleClickOutside);

    // Cleanup event listener on unmount
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [ticketTitleRef, updateNewTicketTitle]);

  useEffect(() => {
    const fetchUserAndAnonUsersData = async () => {
      // Dispatch an action to reset authentication state
      try {
        const response = await getAllUserAndAnonUsers();
        setUserAndAnonUsers(response?.data?.data.map((item: { email: string, _id: string }) => ({ label: item?.email, value: item?._id })) as any[])
      } catch (error) {
        errorResponseApiHandler(error as AxiosError);
      }
    };

    fetchUserAndAnonUsersData();
  }, [])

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
  }, [ticket?.creatorId?._id]);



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

  const updateCreator = async ({ value }: { value: string | null }) => {
    try {
      if (value) {
        const res = await updateTicketCreator(ticket?._id!, value)
        if (res.status === 200) {
          fetchData()
        }
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    } finally{
      setEditOrDelete({ from: "",  action: "" })
    }
  }

  const updateTimekeeping = async () => {
    try {
      if (timeKeepingHour && timeKeepingDescription) {
        const res = await updateTicketTimekeeping(editOrDelete?.timeKeepingId as string, { description: timeKeepingDescription, timeMs: timeKeepingHour})
        if (res.status === 200) {
          fetchTicketTimeKeepings()
        }
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    } finally{
      setEditOrDelete({ from: "",  action: "" })
    }
  }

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

  // ! get users
  async function getUsers(search: string) {

    try {
      // Fetch page data using service function.
      const response = await getTicketOwners(search as string);

      if (response?.status === 200) {
        setUsers(response?.data?.data?.list?.map((item: { email: string, _id: string }) => ({ label: item?.email, value: item?._id })) as any[]);
      }
    } catch (error) {
      // Handle any errors with the errorResponseApiHandler.
      errorResponseApiHandler(error as AxiosError);
    }
  }
  useEffect(() => {
    getUsers("")
  }, [])

  // ! handle assign ticket owner
  const handleAssignTicketOwner = async (ownerId: string) => {
    try {
      const response = await assignTicketOwner(ticket?._id!, ownerId);
      if (response?.status === 200) {
        fetchData();
        setEditOrDelete({from:"",action:""})
        getUsers('');
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    }
  }

  //handle category edit
  const handleCategoryChange = async (categoryId: string) => {
    try {
      const response = await updateCategory(ticket?._id!, categoryId);
      if (response?.status === 200) {
        fetchData();
        setCategory(false);
        setSearch('');
        setEditOrDelete({ from: "",  action: "" })
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    }
  }

  // ! fetch data
  const fetchCategoryData = useCallback(async (pagenum: number = 1) => {
    try {
      const response = await getTicketCategories(
        pagenum,
        process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
        search
      );
      const responseData = response?.data?.data;

      if (response?.status === 200) {
        setCategories(responseData?.list?.map((category: { name: string, _id: string }) => ({ label: category.name, value: category._id })));
        setPage({
          pagenum: responseData?.page,
          total: responseData?.totalCount,
        });
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    }
  }, [ticket?._id, search]);

  useEffect(() => {
    fetchCategoryData();
  }, [fetchCategoryData]);

  
  const updateTicketIdName = async () => {
    try {
      if (ticketId) {
        const res = await updateTicketId(ticket?._id!, ticketId)
        if (res.status === 200) {
          fetchData()
        }
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    } finally {
      setEditOrDelete({ from: "",  action: "" })
    }
  }

  return (
    <PrivateRoute allowedRoles={[1, 2, 3] /* Admin, super admin and User role can access this route */}>
      <AdminLayout>
        <Breadcrumbs breadcrumbs={[{ href: "/tickets", text: "Tickets" }, { text: ticket?.ticketId }]} />
        {/* Title for the ticket page */}
        <div className="flex flex-wrap gap-4 justify-between items-center xs:mb-4 sm:mb-7">
          {editOrDelete.from === "title" && editOrDelete.action === "edit" ? (
            <div className="w-[20%]" ref={ticketTitleRef}>
              <TextInput
                type="text"
                className="w-full"
                label="Ticket Title"
                value={ticketTitle}
                onChange={(e) => setTicketTitle(e.target.value)}
              />
            </div>
          ) : (
            <p
              onMouseEnter={() => setTitleHover(true)}
              onMouseLeave={() => setTitleHover(false)}
              className={`font-bold flex space-x-3 items-center xs:text-2xl sm:text-4xl text-color0E0E0E interFonts flex-1`}
            >
              <span>{ticket?.title}</span>
              {titleHover && (
                <span>
                  <PencilIcon
                    color={themeColors.colorD91A32}
                    className="w-6 h-6"
                    cursor="pointer"
                    onClick={() => {
                      setEditOrDelete({ from: "title", action: "edit" });
                      setTicketTitle(ticket?.title as string);
                    }}
                  />
                </span>
              )}
            </p>
          )}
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
              <li
                className="p-2 border-b cursor-pointer"
                onClick={() => setTab("messages")}
                style={
                  tab === "messages" ? { color: themeColors.colorD91A32, borderColor: themeColors.colorD91A32 } : {}
                }
              >
                Ticket
              </li>
              {AuthState?.roleData?.roleType !== 3 && (
                <li
                  className="p-2 border-b cursor-pointer"
                  onClick={() => setTab("notes")}
                  style={
                    tab === "notes" ? { color: themeColors.colorD91A32, borderColor: themeColors.colorD91A32 } : {}
                  }
                >
                  Notes
                </li>
              )}
              {AuthState?.roleData?.roleType !== 3 && ticket?.creatorId?._id && (
                <li
                  className="p-2 border-b cursor-pointer"
                  onClick={() => setTab("users")}
                  style={
                    tab === "users" ? { color: themeColors.colorD91A32, borderColor: themeColors.colorD91A32 } : {}
                  }
                >
                  Nutzer
                </li>
              )}
              {AuthState?.roleData?.roleType !== 3 && (
                <li
                  className="p-2 border-b cursor-pointer"
                  onClick={() => setTab("internal-comment")}
                  style={
                    tab === "internal-comment"
                      ? { color: themeColors.colorD91A32, borderColor: themeColors.colorD91A32 }
                      : {}
                  }
                >
                  Interne Kommentare
                </li>
              )}
            </ul>
          </div>
          <div className="lg:min-w-[400px] w-full lg:max-w-[400px]">
            <div className="grid grid-cols-3 items-center">
              <Dropdown
                label="Status"
                fullWidth
                select={true}
                value={ticket?.status}
                secondarySelect={{
                  backgroundColor: themeColors.colorD91A32,
                  textColor: themeColors.PrimaryBtnTxtColor,
                }}
                onChange={(e) => {
                  handleTicketStatus(ticket?._id!, e.target.value);
                }}
                options={[
                  { label: "Open", value: "open" },
                  { label: "In Progress", value: "in_progress" },
                  { label: "Follow Up", value: "follow_up" },
                  { label: "Archived", value: "archived" },
                  { label: "Closed", value: "closed" },
                ]}
              />
              <div className="col-span-2 flex justify-end">
                <button className="flex space-x-1 items-center">
                  <span>
                    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M10.75 11.751L16 16.9996L21.25 11.751"
                        stroke={themeColors.colorD91A32}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M16 3L16 16.9963"
                        stroke={themeColors.colorD91A32}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M27 17V24C27 24.2652 26.8946 24.5196 26.7071 24.7071C26.5196 24.8946 26.2652 25 26 25L6 25C5.73478 25 5.48043 24.8946 5.29289 24.7071C5.10536 24.5196 5 24.2652 5 24V17"
                        stroke={themeColors.colorD91A32}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className={"text-sm font-semibold text-colorD91A32"}>Ticket exportieren</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-4 flex-col-reverse lg:flex-row">
          <div className="flex-1">
            {tab === "messages" && <TicketMessages ticket={ticket} id={ticket?._id} />}
            {tab === "notes" && AuthState?.roleData?.roleType !== 3 && <Notes id={ticket?._id} />}
            {tab === "users" && AuthState?.roleData?.roleType !== 3 && (
              <HookFormProvider onSubmit={onSubmit}>
                <KontakDatenForm
                  noteAvailability
                  creatorDetails={creatorDetails}
                  zahlungsmethode={zahlungsmethode}
                  setZahlungsmethode={setZahlungsmethode}
                />
              </HookFormProvider>
            )}
            {tab === "internal-comment" && (
              <TicketMessages isInternalComments={true} ticket={ticket} id={ticket?._id} />
            )}
          </div>
          <div className="lg:min-w-[400px] w-full lg:max-w-[400px]">
            <div className="border">
              {AuthState?.roleData?.roleType === 3 ? (
                <>
                  <div className="px-4 py-2" style={{ backgroundColor: themeColors.colorD6D8DC }}>
                    Status & Follow Up
                  </div>
                  <div className="p-4 space-y-2">
                    <p className="capitalize">Status: {ticket?.status?.replace(/_/g, " ")}</p>
                    {ticket?.status === "follow_up" && ticket?.followUpDate && (
                      <p className="capitalize">
                        Follow Up:{" "}
                        {new Intl.DateTimeFormat("de-DE", {
                          day: "2-digit",
                          month: "2-digit",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                          hour12: false,
                        }).format(new Date(ticket?.followUpDate || new Date()))}
                      </p>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <div className="px-4 py-2" style={{ backgroundColor: themeColors.colorD6D8DC }}>
                    Status & Follow Up
                  </div>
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
                    {ticket?.status === "follow_up" && (
                      <TextInput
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
                      />
                    )}
                  </div>
                  <AssignToBox ticket={ticket} fetchData={fetchData} />
                </>
              )}
              {/* <CategoryBox ticket={ticket} fetchTicketData={fetchData} /> */}
              {ticket?.deviatedCreatorId && (
                <>
                  <div
                    className="px-4 py-2 flex justify-between items-center"
                    style={{ backgroundColor: themeColors.colorD6D8DC }}
                  >
                    <span>Deviator User</span>
                    {AuthState?.roleData?.roleType !== 3 && (
                      <EditIcon
                        color={themeColors.colorD91A32}
                        className="w-4"
                        cursor="pointer"
                        onClick={() => {
                          setDeviator(!isDeviator);
                        }}
                      />
                    )}
                  </div>
                  <div className="px-4 py-2 text-sm">
                    <p>Email: {ticket?.deviatedCreatorId?.email}</p>
                    <p>Tel: {ticket?.deviatedCreatorId?.tel}</p>
                  </div>
                  {isDeviator && (
                    <DeviatorInformationForm ticket={ticket} fetchData={fetchData} setDeviator={setDeviator} />
                  )}
                </>
              )}
              {AuthState?.roleData?.roleType !== 3 && (
                <>
                  <div
                    className="px-4 py-2 flex justify-between items-center"
                    style={{ backgroundColor: themeColors.colorD6D8DC }}
                  >
                    <span>Time Keepings</span>
                    {AuthState?.roleData?.roleType !== 3 && (
                      <span>
                        <EditIcon
                          color={themeColors.colorD91A32}
                          className="w-4"
                          cursor="pointer"
                          onClick={() => setTimeKeeping(!isTimeKeeping)}
                        />
                      </span>
                    )}
                  </div>
                  <ul className="px-4">
                    {timeKeepings?.map((timeKeeping) => (
                      <Fragment key={timeKeeping?._id}>
                        {deleteId === timeKeeping?._id && open ? (
                          <div className="border-b pb-2 my-2">
                            <div className={`interFonts text-color0E0E0E text-sm font-bold mb-1`}>Are you sure?</div>
                            <div className={`interFonts text-color707070 text-xs font-normal`}>
                              Are you sure you want to delete this note?
                            </div>
                            <div className="pt-2 flex flex-wrap gap-x-3">
                              <ButtonSecondary
                                type="button"
                                classes="text-xs !px-2 !py-1 !h-[24px]"
                                text="Cancel"
                                onClick={closeModel}
                              />
                              <ButtonPrimary
                                type="button"
                                classes="text-xs !px-2 !py-1 !h-[24px]"
                                text="Delete"
                                onClick={agreeModel}
                              />
                            </div>
                          </div>
                        ) : (
                          <li className="my-2 border-b pb-2">
                            <h6 className="font-bold text-sm">{timeKeeping?.description}</h6>
                            <span className="font-semibold text-xs">Creator:</span>
                            <span className="text-xs">{timeKeeping?.userId?.email}</span>
                            <div>
                              <span className="font-semibold text-xs">Duration:</span>
                              <span className="text-xs">{msToHours(timeKeeping?.timeMs)}</span>
                            </div>
                            <div className="flex justify-end gap-x-2">
                              <DeleteIcon
                                color={themeColors.colorD91A32}
                                className="w-4"
                                cursor="pointer"
                                onClick={() => {
                                  setOpen(true);
                                  setDeleteId(timeKeeping?._id);
                                }}
                              />
                            </div>
                          </li>
                        )}
                      </Fragment>
                    ))}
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
              )}
              <CategoryBox ticket={ticket} fetchTicketData={fetchData} />
              <ClassificationBox ticket={ticket} fetchTicketData={fetchData} />
            </div>
            {/* ============================= */}
            <div className="flex flex-col space-y-3">
              {/* Details content here */}
              <Box style={{ background: themeColors.colorF3F3F3 }} title="Details" />
              <Box>
                <div className="px-2 flex space-y-3 flex-col">
                  <div className="grid space-x-3 items-center grid-cols-4">
                    <span>Ersteller</span>
                    {editOrDelete.from === "creator" && editOrDelete.action === "edit" ? (
                      <div className="col-span-3">
                        <AutocompleteInput
                          disablePortal
                          fullWidth
                          freeSolo={false}
                          label="Search"
                          options={userAndAnonUsers}
                          id="search"
                          onChange={(e, value) => {
                            updateCreator(value);
                          }}
                        />
                      </div>
                    ) : (
                      <div className="flex space-x-1 col-span-3 items-center">
                        <span className="text-color707070">
                          {ticket?.creatorId?.email || ticket?.deviatedCreatorId?.email}
                        </span>
                        <span className="cursor-pointer">
                          <PencilIcon
                            color={themeColors.colorD91A32}
                            className="w-4 h-4"
                            cursor="pointer"
                            onClick={() => {
                              setEditOrDelete({ from: "creator", action: "edit" });
                              // setOpen(true);
                              // setDeleteId(timeKeeping?._id);
                            }}
                          />
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="grid space-x-3 items-center grid-cols-4">
                    <span>Betreuer</span>
                    {editOrDelete.from === "assignee" && editOrDelete.action === "edit" ? (
                      <div className="col-span-3">
                        <AutocompleteInput
                          disablePortal
                          renderInput={(params) => <TextInput {...params} label="Search" fullWidth />}
                          fullWidth
                          freeSolo={false}
                          label="Search"
                          options={users || []}
                          id="search"
                          onInputChange={(e, value) => {
                            getUsers(value);
                          }}
                          onChange={(e, value) => {
                            handleAssignTicketOwner(value?.value as string);
                          }}
                        />
                      </div>
                    ) : (
                      <div className="flex space-x-1 col-span-3 items-center">
                        <span className="text-color707070">{ticket?.ownerId?.email}</span>
                        <span className="cursor-pointer">
                          <PencilIcon
                            color={themeColors.colorD91A32}
                            className="w-4 h-4"
                            cursor="pointer"
                            onClick={() => {
                              setEditOrDelete({ from: "assignee", action: "edit" });
                              // setOpen(true);
                              // setDeleteId(timeKeeping?._id);
                            }}
                          />
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="grid space-x-3 grid-cols-4">
                    <span>ID</span>
                    {editOrDelete.from === "ticketId" && editOrDelete.action === "edit" ? (
                      <div className="col-span-3">
                        <TextInput
                          type="text"
                          label="ID"
                          name="ID"
                          value={ticketId}
                          onChange={(e) => setTicketId(e.target.value)}
                        />
                        <div className="mt-2 flex justify-end space-x-2">
                          <ButtonSecondary
                            type="button"
                            classes="text-xs !px-2 !py-1 !h-[24px]"
                            text="Cancel"
                            onClick={() => setEditOrDelete({ from: "", action: "" })}
                          />
                          <ButtonPrimary
                            type="button"
                            classes="text-xs !px-2 !py-1 !h-[24px]"
                            text="Update"
                            onClick={updateTicketIdName}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="flex space-x-1 col-span-3 items-center">
                        <span className="text-color707070">{ticket?.ticketId}</span>
                        <span className="cursor-pointer">
                          <PencilIcon
                            color={themeColors.colorD91A32}
                            className="w-4 h-4"
                            cursor="pointer"
                            onClick={() => {
                              setEditOrDelete({ from: "ticketId", action: "edit" });
                              setTicketId(ticket?.ticketId as string);
                              // setOpen(true);
                              // setDeleteId(timeKeeping?._id);
                            }}
                          />
                        </span>
                        <span className="cursor-pointer">
                          <DeleteIcon
                            color={themeColors.colorD91A32}
                            className="w-4"
                            cursor="pointer"
                            onClick={() => {
                              setEditOrDelete({ from: "ticketId", action: "delete" });
                              // setOpen(true);
                              // setDeleteId(timeKeeping?._id);
                            }}
                          />
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="grid space-x-3 items-center grid-cols-4">
                    {" "}
                    <span>Kategorien</span>
                    {editOrDelete.from === "category" && editOrDelete.action === "edit" ? (
                      <div className="col-span-3">
                        <AutocompleteInput
                          disablePortal
                          renderInput={(params) => <TextInput {...params} label="Search" fullWidth />}
                          options={categories || []}
                          id="search"
                          onInputChange={(e, value) => {
                            setSearch(value);
                          }}
                          onChange={(e, value) => {
                            handleCategoryChange(value?.value as string);
                          }}
                          fullWidth
                          freeSolo={false}
                          label="Search"
                        />
                      </div>
                    ) : (
                      <div className="text-color707070 col-span-3 flex flex-col">
                        <div className="flex space-x-1 items-center">
                          <div>{ticket?.categoryId?.name}</div>
                          <span className="cursor-pointer">
                            <PencilIcon
                              color={themeColors.colorD91A32}
                              className="w-4 h-4"
                              cursor="pointer"
                              onClick={() => {
                                setEditOrDelete({ from: "category", action: "edit" });
                                // setOpen(true);
                                // setDeleteId(timeKeeping?._id);
                              }}
                            />
                          </span>

                          <span className="cursor-pointer">
                            <DeleteIcon
                              color={themeColors.colorD91A32}
                              className="w-4"
                              cursor="pointer"
                              onClick={() => {
                                setEditOrDelete({ from: "category", action: "delete" });
                                // setOpen(true);
                                // setDeleteId(timeKeeping?._id);
                              }}
                            />
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </Box>
              {/* Details Content End Here */}
              {/* Time keeping content start here */}
              <Box style={{ background: themeColors.colorF3F3F3 }} title="Bearbeitungshistorie" />
              <Box>
                <div className="flex space-y-3 flex-col">
                  {timeKeepings?.map((timeKeeping) => (
                    <Fragment key={timeKeeping?._id}>
                      {deleteId === timeKeeping?._id && open ? (
                        <div className="border-b pb-2 my-2">
                          <div className={`interFonts text-color0E0E0E text-sm font-bold mb-1`}>Are you sure?</div>
                          <div className={`interFonts text-color707070 text-xs font-normal`}>
                            Are you sure you want to delete this note?
                          </div>
                          <div className="pt-2 flex flex-wrap gap-x-3">
                            <ButtonSecondary
                              type="button"
                              classes="text-xs !px-2 !py-1 !h-[24px]"
                              text="Cancel"
                              onClick={closeModel}
                            />
                            <ButtonPrimary
                              type="button"
                              classes="text-xs !px-2 !py-1 !h-[24px]"
                              text="Delete"
                              onClick={agreeModel}
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="text-color707070 flex col-span-3 flex-col">
                          <div className="flex justify-between space-x-2">
                            <div>{timeKeeping?.userId?.email}</div>
                            <div className="flex space-x-1 col-span-3 items-center">
                              <div>{msToHours(timeKeeping?.timeMs).split(" ")[0]}</div>
                              <span className="cursor-pointer">
                                <PencilIcon
                                  color={themeColors.colorD91A32}
                                  className="w-4 h-4"
                                  cursor="pointer"
                                  onClick={() => {
                                    setEditOrDelete({
                                      from: "timekeeping",
                                      action: "edit",
                                      timeKeepingId: timeKeeping._id,
                                    });
                                    setTimeKeepingDescription(timeKeeping.description);
                                    // setOpen(true);
                                    // setDeleteId(timeKeeping?._id);
                                  }}
                                />
                              </span>
                              <span className="cursor-pointer">
                                <DeleteIcon
                                  color={themeColors.colorD91A32}
                                  className="w-4"
                                  cursor="pointer"
                                  onClick={() => {
                                    setOpen(true);
                                    setDeleteId(timeKeeping?._id);
                                  }}
                                />
                              </span>
                            </div>
                          </div>
                          <h6 className="font-bold text-sm">{timeKeeping?.description}</h6>
                        </div>
                      )}
                    </Fragment>
                  ))}
                </div>
                {isTimeKeeping ? (
                  <TimeKeepingForm ticket={ticket as ITicket} fetchData={fetchTicketTimeKeepings} />
                ) : (
                  <ButtonDashed
                    onClick={() => setTimeKeeping(!isTimeKeeping)}
                    text="Neuen Eintrag hinzufügen"
                    containerClasses={`${timeKeepings.length && "mt-4"} mx-3`}
                    // curstomPadding="py-2 px-4"
                  />
                )}
                {editOrDelete.from === "timekeeping" && editOrDelete.action === "edit" && (
                  <div className="space-y-4">
                    <TextInput
                      label="Description"
                      multiline
                      rows={3}
                      fullWidth
                      value={timeKeepingDescription}
                      onChange={(e) => setTimeKeepingDescription(e.target.value)}
                    />
                    {/*<TextInput*/}
                    {/*    label='Time'*/}
                    {/*    helperText='2h 30m 0s'*/}
                    {/*    type="number"*/}
                    {/*    register={register("time", {*/}
                    {/*      required: themeMessages.RequiredField,*/}
                    {/*    })}*/}
                    {/*    error={!!errors.time}*/}
                    {/*    errorMessage={errors?.time?.message as string}*/}
                    {/*/>*/}
                    <TimeInput
                      label="24 hours"
                      ampm={false}
                      // value={timeKeepingHour}  // assuming timeKeepingHour is a Dayjs object
                      onChange={(newValue) => {
                        if (newValue) {
                          setTimeKeepingHour(convertToMilliseconds(newValue.format("HH:mm")));
                        }
                      }}
                    />
                    <ButtonPrimary text="Update" onClick={updateTimekeeping} type="submit" classes="w-full" />
                    <ButtonSecondary
                      text="Cancel"
                      onClick={() => setEditOrDelete({ from: "", action: "", timeKeepingId: "" })}
                      type="submit"
                      classes="w-full"
                    />
                  </div>
                )}
              </Box>
              {/* Time keeping content end here */}
              {/* last content here */}
            </div>
          </div>
        </div>
      </AdminLayout>
    </PrivateRoute>
  );
}

export default Ticket;
