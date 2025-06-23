"use client";

import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { AxiosError } from "axios";
import AppBreadcrumbs from "components/breadCrumbs/breadCrumbs";
import {
  DownloadIcon,
  MenuIcon,
  MergeIcon,
  PencilIcon,
} from "@blueprint/frontend/components/icons/icons";
import TextArea from "@blueprint/frontend/components/textArea/textArea";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import ToogleMenu from "@blueprint/frontend/components/toogleMenu/toogleMenu";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import {
  IMessage,
  ITicket,
} from "@blueprint/shared/interfaces/ticket/ticketInterface";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import PrivateRoute from "components/privateRoute/privateRoute";

import {
  assignTicketOwner,
  deleteTicketTimekeeping,
  getTicketById,
  getTicketCategories,
  getTicketMessagesById,
  getTicketOwners,
  getTicketTimeKeepings,
  updateCategory,
  updateTicketCreator,
  updateTicketId,
  updateTickeTitle,
  updateTicketStatus,
  updateTicketTimekeeping,
} from "@blueprint/frontend/services/ticket/ticketService";
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm";
import { UserSettingValues } from "@blueprint/shared/interfaces/user/userInterface";
import fileToBase64 from "@blueprint/shared/utils/file/fileToBase64";
import { updateUserDetailsService } from "@blueprint/frontend/services/user/userService";
import {
  getAllUserAndAnonUsers,
  getByIdService,
} from "@blueprint/frontend/services/user/userService";
import { TimeKeeping } from "@blueprint/shared/interfaces/ticket/ticketInterface";
import {
  msToHours,
  convertToMilliseconds,
} from "@blueprint/shared/utils/datetime";
import PrimaryDropdownSelect from "@blueprint/frontend/components/filterButton/filterButton";
import { AdminLayout } from "components/layout/layout";
import TicketDetailsRightSidebar from "views/ticket/detailsRightSidebar";
import KontakDatenForm from "views/userSettings/kontakDaten";
import TicketMessages from "views/ticket/messages";
import MergeModal from "views/ticket/mergeModal";
import { AuthContext } from "context/auth.context";
import { statusDropDownData } from "../../../../constants/filterData";

const Ticket: React.FC = () => {
  const { state: AuthState, dispatch: AuthDispatch } = useContext(
    AuthContext
  ) || {
    state: { userData: { email: "" } },
    dispatch: () => {},
  };
  const router = useRouter();
  const { id } = useParams();
  const [ticket, setTicket] = useState<ITicket | null>(null);
  const [tab, setTab] = useState("messages");
  const [isTimeKeeping, setIsTimeKeeping] = useState(false);
  const [timeKeepings, setTimeKeepings] = useState<TimeKeeping[]>([]);
  const [page, setPage] = useState({ pagenum: 1, total: 0 });
  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [zahlungsmethode, setZahlungsmethode] = useState<string>("");
  const [creatorDetails, setCreatorDetails] = useState(null);
  const [editOrDelete, setEditOrDelete] = useState<{
    from: string;
    timeKeepingId?: string | undefined;
    action: string;
  }>({ from: "", action: "" });
  const [userAndAnonUsers, setUserAndAnonUsers] = useState<
    { label: string; value: string; userDetails: any }[]
  >([]);
  const [users, setUsers] = useState<
    { label: string; value: string; userDetails: any }[]
  >([]);
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState<
    { label: string; value: string }[]
  >([]);
  const [isCategory, setCategory] = useState(false);
  const [ticketId, setTicketId] = useState("");
  const [timeKeepingDescription, setTimeKeepingDescription] = useState("");
  const [timeKeepingHour, setTimeKeepingHour] = useState<string | null>(null);
  const [timeKeepingDate, setTimeKeepingDate] = useState<string | null>(null);
  const [ticketTitle, setTicketTitle] = useState("");
  const [titleHover, setTitleHover] = useState(false);
  const ticketTitleRef = useRef<HTMLDivElement | null>(null);
  const [isUpdateNote, setIsUpdateNote] = useState(false);
  const [showMergeOption, setShowMergeOption] = useState(false);
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false); // Track loading state
  const [hasMore, setHasMore] = useState(true);
  const [messagePage, setMessagePage] = useState({ pagenum: 1, total: 0 });
  const selectedStatus =
    statusDropDownData.find((option) => option.value === ticket?.status)
      ?.label || "";
  const updateNewTicketTitle = async () => {
    try {
      if (ticketTitle) {
        const res = await updateTickeTitle(ticket?._id!, ticketTitle);
        if (res.status === 200) {
          fetchData();
        }
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    } finally {
      setEditOrDelete({ from: "", action: "" });
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        ticketTitleRef.current &&
        !ticketTitleRef.current.contains(event.target as Node)
      ) {
        updateNewTicketTitle();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [ticketTitleRef, updateNewTicketTitle]);

  useEffect(() => {
    const fetchUserAndAnonUsersData = async () => {
      try {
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
      }
    };

    fetchUserAndAnonUsersData();
  }, []);

  async function fetchUserDetailsData(creatorId: string) {
    try {
      const response = await getByIdService({ id: creatorId });
      if (response?.status === 200) {
        setCreatorDetails(response?.data?.data);
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    }
  }

  const creatorId =
    typeof ticket?.creatorId === "object" && "_id" in ticket.creatorId
      ? ticket.creatorId?._id
      : null;

  useEffect(() => {
    if (creatorId) {
      fetchUserDetailsData(creatorId.toString());
    }
  }, [creatorId, isUpdateNote]);

  const fetchTicketTimeKeepings = useCallback(
    async (pagenum: number = 1) => {
      if (!ticket) return;
      try {
        const response = await getTicketTimeKeepings(
          ticket?._id,
          pagenum,
          process.env.NEXT_PUBLIC_PAGINATION_LIMIT
        );
        const responseData = response?.data?.data;
        if (response?.status === 200) {
          const convertedTimeKeepings = responseData?.list?.map(
            (item: any) => ({
              ...item,
              timeMs: msToHours(item.timeMs), // Assuming msToHour is the function to convert timeMs to hours
            })
          );

          setTimeKeepings(convertedTimeKeepings);
          setPage({
            pagenum: responseData?.page,
            total: responseData?.totalCount,
          });
        }
      } catch (error) {
        errorResponseApiHandler(error as AxiosError, router);
      }
    },
    [ticket?._id]
  );

  useEffect(() => {
    fetchTicketTimeKeepings();
  }, [fetchTicketTimeKeepings]);

  async function fetchData() {
    try {
      const response = await getTicketById(id as string);

      if (response?.status === 200) {
        setTicket(response?.data?.data as ITicket);
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    }
  }

  useEffect(() => {
    if (id) {
      fetchData();
    }
  }, [id]);

  const handleTicketStatus = async (ticketId: string, status: string) => {
    try {
      const response = await updateTicketStatus(ticketId, status);
      if (response?.status === 200) {
        fetchData();
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    }
  };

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
      errorResponseApiHandler(error as AxiosError, router);
    }
  };

  const updateCreator = async ({ value }: { value: string | null }) => {
    try {
      if (value) {
        const res = await updateTicketCreator(ticket?._id!, value);
        if (res.status === 200) {
          fetchData();
        }
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    } finally {
      setEditOrDelete({ from: "", action: "" });
    }
  };

  const updateTimekeeping = async () => {
    try {
      if (timeKeepingHour && timeKeepingDescription && timeKeepingDate) {
        const res = await updateTicketTimekeeping(
          editOrDelete?.timeKeepingId as string,
          {
            description: timeKeepingDescription,
            timeMs: convertToMilliseconds(timeKeepingHour),
            date: timeKeepingDate,
          }
        );
        if (res.status === 200) {
          fetchTicketTimeKeepings();
        }
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    } finally {
      setEditOrDelete({ from: "", action: "" });
    }
  };

  const userData = creatorDetails
    ? creatorDetails
    : (AuthState?.userData as UserSettingValues);

  const onSubmit = async (data: UserSettingValues) => {
    try {
      let base64MetaPicture: File[] | null | undefined | string =
        userData?.logo;
      if (typeof data?.logo === "object" && data?.logo !== null) {
        base64MetaPicture = await fileToBase64(data?.logo && data?.logo[0]);
      }
      data.logo = base64MetaPicture;
      data._id = userData?._id;
      data.zahlungsmethode = zahlungsmethode;
      data.primärfarbe = data.primärfarbe ? `#${data.primärfarbe}` : null;
      delete data?.confirmPassword;
      delete data?.tfaEnabled;
      delete data?.email;
      let response = await updateUserDetailsService(data);
      if (response?.status === 200) {
        toast.custom(<Toast message={response?.data?.message} />);
        router.push(`/app/tickets/${id}`);
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    }
  };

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

  const handleAssignTicketOwner = async (ownerId: string | null) => {
    try {
      if (ownerId === "null") {
        ownerId = null;
      }
      const response = await assignTicketOwner(ticket?._id!, ownerId);
      if (response?.status === 200) {
        fetchData();
        setEditOrDelete({ from: "", action: "" });
        getUsers("");
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    }
  };

  const handleCategoryChange = async (categoryId: string) => {
    try {
      const response = await updateCategory(ticket?._id!, categoryId);
      if (response?.status === 200) {
        fetchData();
        setCategory(false);
        setSearch("");
        setEditOrDelete({ from: "", action: "" });
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    }
  };

  const fetchCategoryData = useCallback(
    async (pagenum: number = 1) => {
      try {
        const response = await getTicketCategories(
          pagenum,
          process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
          search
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
    },
    [ticket?._id, search]
  );

  useEffect(() => {
    fetchCategoryData();
  }, [fetchCategoryData]);

  const updateTicketIdName = async () => {
    try {
      if (ticketId) {
        const res = await updateTicketId(ticket?._id!, ticketId);
        if (res.status === 200) {
          fetchData();
        }
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    } finally {
      setEditOrDelete({ from: "", action: "" });
    }
  };

  const fetchMessageData = useCallback(
    async (pagenum: number = 1, scrolled: boolean = false) => {
      if (!ticket?._id) return;
      try {
        setIsLoading(true);
        const response = await getTicketMessagesById(
          pagenum,
          process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
          ticket?._id!
        );

        let responseList;
        const responseData = response?.data?.data;
        responseList = response?.data?.data?.list;

        if (response?.status === 200) {
          if (scrolled) setMessages((prev) => [...prev, ...responseList]);
          else setMessages(responseList);
          setMessagePage({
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
    [ticket?._id]
  );

  useEffect(() => {
    fetchMessageData();
  }, [fetchMessageData]);

  return (
    <PrivateRoute
      allowedRoles={
        [1, 2, 3] /* Admin, super admin and User role can access this route */
      }
    >
      <AdminLayout>
        <AppBreadcrumbs
          breadcrumbs={[
            { href: "/app/tickets", text: "Tickets" },
            { text: ticket?.ticketId },
          ]}
        />
        {/* Title for the ticket page */}
        <div className="flex flex-wrap gap-4 justify-between items-center xs:mb-4 sm:mb-7">
          {editOrDelete.from === "title" && editOrDelete.action === "edit" ? (
            <div className="w-[20%]" ref={ticketTitleRef}>
              <TextArea
                rows={1}
                value={ticketTitle}
                autoFocus={true}
                placeholder="Ticket Title"
                className="!text-3xl !font-extrabold !leading-[44px] !w-full py-1 bodyText text-color0E0E0E xs:w-full sm:w-full md:w-full lg:w-1/3 xl:w-1/4"
                onChange={(e: any) => setTicketTitle(e.target.value)}
              />
            </div>
          ) : (
            <p
              onMouseEnter={() => setTitleHover(true)}
              onMouseLeave={() => setTitleHover(false)}
              className={`font-bold flex space-x-3 items-center xs:text-2xl sm:text-4xl text-color0E0E0E interFonts flex-1`}
            >
              <span
                onClick={() => {
                  setEditOrDelete({ from: "title", action: "edit" });
                  setTicketTitle(ticket?.title as string);
                }}
              >
                {ticket?.title}
              </span>
              {titleHover && (
                <span>
                  <div className="flex items-center">
                    <div className="mr-2 edit-svg">
                      <PencilIcon color={themeColors?.colorD91A32} />
                    </div>
                  </div>
                </span>
              )}
            </p>
          )}
        </div>
        {/* Tabs title, status and download button in a row*/}
        <div className="mb-6 flex items-start xl:items-end gap-6 flex-col-reverse lg:flex-row">
          <div className="flex-1">
            <div className="flex">
              <ul className="flex text-sm">
                <li
                  className="p-2 border-b cursor-pointer text-color707070 font-medium text-base"
                  onClick={() => setTab("messages")}
                  style={
                    tab === "messages"
                      ? {
                          color: themeColors.colorD91A32,
                          borderColor: themeColors.colorD91A32,
                        }
                      : {}
                  }
                >
                  Ticket
                </li>
                {AuthState?.roleData?.roleType !== 3 && creatorId && (
                  <li
                    className="p-2 border-b cursor-pointer text-color707070 font-medium text-base"
                    onClick={() => setTab("users")}
                    style={
                      tab === "users"
                        ? {
                            color: themeColors.colorD91A32,
                            borderColor: themeColors.colorD91A32,
                          }
                        : {}
                    }
                  >
                    Nutzer
                  </li>
                )}
                {AuthState?.roleData?.roleType !== 3 &&
                ((ticket?.attachments && ticket?.attachments?.length > 0) ||
                  messages.filter((m) => m.messageHtml.includes("<img"))
                    .length > 0) ? (
                  <li
                    className="p-2 border-b cursor-pointer text-color707070 font-medium text-base"
                    onClick={() => setTab("anlagen")}
                    style={
                      tab === "anlagen"
                        ? {
                            color: themeColors.colorD91A32,
                            borderColor: themeColors.colorD91A32,
                          }
                        : {}
                    }
                  >
                    Anlagen
                  </li>
                ) : null}
                {AuthState?.roleData?.roleType !== 3 &&
                  messages.filter((m) => m.messageType === "internal_comment")
                    .length > 0 && (
                    <li
                      className="p-2 border-b cursor-pointer text-color707070 font-medium text-base"
                      onClick={() => setTab("internal-comment")}
                      style={
                        tab === "internal-comment"
                          ? {
                              color: themeColors.colorD91A32,
                              borderColor: themeColors.colorD91A32,
                            }
                          : {}
                      }
                    >
                      Interne Kommentare
                    </li>
                  )}
              </ul>
              <div className="flex-1 border-b"></div>
            </div>
          </div>
          <div className="2xl:w-[30%] xl:w-[35%] w-full">
            <div className="flex justify-between items-center">
              <div className="w-fit md:w-full">
                <PrimaryDropdownSelect
                  label="Status"
                  filterButtonDesignProps={{
                    paddingLeft: "16px !important",
                    paddingVertical: "10px",
                    iconColor: themeColors.SecondaryBtnTxtColor,
                  }}
                  bgColor={themeColors.PrimaryBtnColor}
                  textColor={themeColors.activeMenuTxt}
                  value={selectedStatus}
                  onChange={(e) => {
                    handleTicketStatus(ticket?._id!, e.target.value);
                  }}
                  options={statusDropDownData.filter(
                    (option) => option.value !== "follow_up"
                  )}
                />
              </div>
              <div className="col-span-2 flex justify-end">
                <ToogleMenu
                  menuItems={[
                    {
                      label: (
                        <div className="flex space-x-1 items-center">
                          <span>
                            <DownloadIcon color={themeColors.colorD91A32} />
                          </span>
                          <span
                            className={
                              "font-medium text-colorD91A32 interFonts"
                            }
                          >
                            Ticket exportieren
                          </span>
                        </div>
                      ),
                      onClick: () => console.log("Profile clicked"),
                    },
                    {
                      label: (
                        <div className="flex space-x-1 items-center">
                          <span>
                            <MergeIcon color={themeColors.colorD91A32} />
                          </span>
                          <span className="font-medium text-colorD91A32 interFonts">
                            Ticket fusionieren
                          </span>
                        </div>
                      ),
                      onClick: () => setShowMergeOption(true),
                    },
                  ]}
                  menuLabel={
                    <div className="flex space-x-1 items-center">
                      <span>
                        <MenuIcon color={themeColors.colorD91A32} />
                      </span>
                      <span className={"font-medium text-colorD91A32"}>
                        Optionen
                      </span>
                    </div>
                  }
                />
              </div>
            </div>
          </div>
        </div>
        {/* Tabs detail*/}
        <div className="flex gap-6 flex-col lg:flex-row">
          {/* Tabs detail and text editor*/}
          <div className="flex-1">
            {tab === "messages" && (
              <TicketMessages
                hasMore={hasMore}
                isLoading={isLoading}
                page={messagePage}
                fetchData={fetchMessageData}
                messages={messages}
                creatorDetails={creatorDetails}
                ticket={ticket}
                id={ticket?._id}
              />
            )}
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
            {tab === "anlagen" && (
              <TicketMessages
                hasMore={hasMore}
                isLoading={isLoading}
                page={messagePage}
                fetchData={fetchMessageData}
                messages={messages}
                isAnlagen={true}
                ticket={ticket}
                id={ticket?._id}
              />
            )}
            {tab === "internal-comment" && (
              <TicketMessages
                hasMore={hasMore}
                isLoading={isLoading}
                page={messagePage}
                fetchData={fetchMessageData}
                messages={messages}
                isInternalComments={true}
                ticket={ticket}
                id={ticket?._id}
              />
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
            ticketId={ticket?._id || ""}
            setTicketId={setTicketId}
            timeKeepingDescription={timeKeepingDescription}
            setTimeKeepingDescription={setTimeKeepingDescription}
            timekeepingHour={timeKeepingHour}
            setTimeKeepingHour={setTimeKeepingHour}
            timekeepingDate={timeKeepingDate}
            setTimekeepingDate={setTimeKeepingDate}
            updateTimekeeping={updateTimekeeping}
            open={open}
            setOpen={setOpen}
            agreeModel={agreeModel}
            closeModel={closeModel}
            deleteId={deleteId}
            setDeleteId={setDeleteId}
          />
        </div>
        <MergeModal
          refreshData={{
            messages: fetchMessageData,
            timekeepings: fetchTicketTimeKeepings,
          }}
          setShowMergeOption={setShowMergeOption}
          open={showMergeOption}
          ticket={ticket}
        />
      </AdminLayout>
    </PrivateRoute>
  );
};
export default Ticket;
