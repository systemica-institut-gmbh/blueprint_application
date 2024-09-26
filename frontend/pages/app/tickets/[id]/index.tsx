import Dropdown from "@blueprint/frontend/components/dropdown/dropdown";
import {PencilIcon} from "@blueprint/frontend/components/icons/icons";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { ITicket } from "@shared/interfaces/ticketInterface";
import { AxiosError } from "axios";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";
import { themeColors } from "constants/colorCodes";
import { AuthContext } from "context/auth.context";
import { useRouter } from "next/router";
import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { assignTicketOwner, deleteTicketTimekeeping, getTicketById, getTicketCategories, getTicketOwners, getTicketTimeKeepings, updateCategory, updateFollowUpDate, updateTicketCreator, updateTicketId, updateTickeTitle, updateTicketStatus, updateTicketTimekeeping } from "services/ticket/ticketService";
import TicketMessages from "views/ticket/messages";
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm";
import KontakDatenForm from "views/userSettings/kontakDaten";
import { UserSettingValues } from "@blueprint/shared/interfaces/userInterface";
import fileToBase64 from "@shared/utils/fileToBase64";
import { updateUserDetailsService } from "@blueprint/frontend/services/user/userService";
import { getAllUserAndAnonUsers, getByIdService } from "services/user/userService";
import TicketDetailsRightSidebar from "views/ticket/detailsRightSidebar";
import MergeModal from "views/ticket/mergeModal";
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
  const [isTimeKeeping, setIsTimeKeeping] = useState(false);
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
  const [isUpdateNote, setIsUpdateNote] = useState(false);
  const [showMergeOption, setShowMergeOption] = useState(false)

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
  }, [ticket?.creatorId?._id, isUpdateNote]);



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
          <button
            onClick={() => setShowMergeOption(true)}
            className="bg-colorD91A32 flex text-sm space-x-2 items-center px-4 py-2 text-white font-medium"
          >
            <svg
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              width="20px"
              height="20px"
              viewBox="0 0 32.00 32.00"
              fill={themeColors.PrimaryBtnTxtColor}
              stroke={themeColors.PrimaryBtnTxtColor}
              stroke-width="0.00032"
            >
              <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
              <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
              <g id="SVGRepo_iconCarrier">
                {" "}
                <style type="text/css"> </style>{" "}
                <path d="M25,4v4.101c0,2.137-0.832,4.146-2.343,5.657l-3.9,3.899c-0.477,0.477-0.858,1.023-1.146,1.612 c-0.232-0.764-0.573-1.49-1.003-2.168c0.225-0.299,0.465-0.589,0.734-0.858l3.9-3.899C22.376,11.21,23,9.703,23,8.101V4H25z M17,25.586v-3.687c0-2.137-0.832-4.146-2.343-5.657l-3.9-3.899C9.624,11.21,9,9.703,9,8.101V4H7v4.101 c0,2.137,0.832,4.146,2.343,5.657l3.9,3.899C14.376,18.79,15,20.297,15,21.899v3.687l-2.293-2.293l-1.414,1.414L16,29.414 l4.707-4.707l-1.414-1.414L17,25.586z"></path>{" "}
              </g>
            </svg>
            Merge
          </button>
        </div>
        {/* Tabs title, status and download button in a row*/}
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
              {AuthState?.roleData?.roleType !== 3 && ticket?.attachments?.length ? (
                <li
                  className="p-2 border-b cursor-pointer"
                  onClick={() => setTab("anlagen")}
                  style={
                    tab === "anlagen" ? { color: themeColors.colorD91A32, borderColor: themeColors.colorD91A32 } : {}
                  }
                >
                  Anlagen
                </li>
              ) : null}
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
        {/* Tabs detail*/}
        <div className="flex gap-4 flex-col-reverse lg:flex-row">
          {/* Tabs detail and text editor*/}
          <div className="flex-1">
            {tab === "messages" && <TicketMessages ticket={ticket} id={ticket?._id} />}
            {tab === "users" && AuthState?.roleData?.roleType !== 3 && (
              <HookFormProvider onSubmit={onSubmit}>
                <KontakDatenForm
                  noteAvailability
                  setIsUpdateNote={setIsUpdateNote}
                  creatorDetails={creatorDetails}
                  zahlungsmethode={zahlungsmethode}
                  setZahlungsmethode={setZahlungsmethode}
                />
              </HookFormProvider>
            )}
            {tab === "anlagen" && <TicketMessages isAnlagen={true} ticket={ticket} id={ticket?._id} />}
            {tab === "internal-comment" && (
              <TicketMessages isInternalComments={true} ticket={ticket} id={ticket?._id} />
            )}
          </div>
          {/* Details Sidebar*/}
          <TicketDetailsRightSidebar
            ticket={ticket}
            userAndAnonUsers={userAndAnonUsers}
            users={users}
            categories={categories}
            timeKeepings={timeKeepings}
            isTimeKeeping={isTimeKeeping}
            setIsTimeKeeping={setIsTimeKeeping}
            fetchData={fetchData}
            fetchTicketTimeKeepings={fetchTicketTimeKeepings}
            handleAssignTicketOwner={handleAssignTicketOwner}
            handleCategoryChange={handleCategoryChange}
            getUsers={getUsers}
            updateCreator={updateCreator}
            updateTicketIdName={updateTicketIdName}
            setEditOrDelete={setEditOrDelete}
            editOrDelete={editOrDelete}
            ticketId={ticketId}
            setTicketId={setTicketId}
            timeKeepingDescription={timeKeepingDescription}
            setTimeKeepingDescription={setTimeKeepingDescription}
            setTimeKeepingHour={setTimeKeepingHour}
            updateTimekeeping={updateTimekeeping}
            open={open}
            setOpen={setOpen}
            agreeModel={agreeModel}
            closeModel={closeModel}
            deleteId={deleteId}
            setDeleteId={setDeleteId}
          />
        </div>
        <MergeModal onClose={() => setShowMergeOption(false)} open={showMergeOption} ticket={ticket} />
      </AdminLayout>
    </PrivateRoute>
  );
}
export default Ticket;
