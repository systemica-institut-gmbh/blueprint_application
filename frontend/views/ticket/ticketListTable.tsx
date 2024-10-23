import CustomAutoComplete from "@blueprint/frontend/components/customAutoComplete/customAutoComplete";
import Popover from "@blueprint/frontend/components/popover/popover";
import Table from "@blueprint/frontend/components/table/table";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { Avatar } from "@mui/material";
import { ITicket, TableColumn, TicketListTableProps } from "@shared/interfaces/ticketInterface";
import { AxiosError } from "axios";
import PrimaryDropdownSelect from "components/filterButton/filterButton";
import { themeColors } from "constants/colorCodes";
import { AuthContext } from "context/auth.context";
import { useRouter } from "next/router";
import React, { useContext, useEffect, useRef, useState } from "react";
import { assignTicketOwner, updateTicketCreator, updateTicketStatus } from "services/ticket/ticketService";
import { getGermanWord } from "utils";

const TicketListTable: React.FC<TicketListTableProps> = ({ ticketList, userAndAnonUsers, users, fetchData, getUsers }) => {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [assigneeAnchor, setAssigneeAnchor] = useState<HTMLElement | null>(null);
  const router = useRouter();
  const assigneeOpen = Boolean(assigneeAnchor);
  const open = Boolean(anchor);
  const creatorRef = useRef<HTMLDivElement | null>(null);
  const assigneeRef = useRef<HTMLDivElement | null>(null);
  const [searchCreator, setSearchCreator] = useState("");
  const [searchAssignee, setSearchAssignee] = useState("");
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

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchor(anchor ? null : event.currentTarget);
  };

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

  const handleAssigneeClick = (event: React.MouseEvent<HTMLElement>) => {
    setAssigneeAnchor(assigneeAnchor ? null : event.currentTarget);
  };

  const updateCreator = async ({ value }: { value: string | null }) => {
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
      setEdit({
        hoverEditCreator: false,
        itemId: "",
        id: "",
        hoverEditAssignee: false,
        isEdit: {},
      });
    }
  };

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

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (creatorRef.current && !creatorRef.current.contains(event.target as Node)) {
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
      if (assigneeRef.current && !assigneeRef.current.contains(event.target as Node)) {
        setEdit({
          hoverEditCreator: false,
          itemId: "",
          id: "",
          hoverEditAssignee: false,
          isEdit: {},
        });
        setSearchAssignee("");
        setAssigneeAnchor(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [assigneeRef]);

  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: null, roleData: null }, // Initialize roleData with null
  };

  const getInitials = (vorname: string, nachname: string): string => {
    return vorname && nachname
      ? (vorname?.charAt(0).toUpperCase() || "") + (nachname.charAt(0).toUpperCase() || "")
      : "";
  };

  // Column definitions for the CMS table
  const columns: TableColumn[] = [
    {
      header: "ID",
      key: "_id",
      sortable: true,
      sortOrder: "ascending",
      thClassName: "whitespace-nowrap",
      tdClassName: "whitespace-nowrap !align-top !px-2",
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
      thClassName: "whitespace-nowrap !px-2",
      tdClassName: "!align-top !min-w-[25ch] !px-2",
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
      key: "creatorId.email || deviatedCreatorId.email",
      sortable: true,
      sortOrder: "ascending",
      thClassName: "whitespace-wrap !px-2",
      tdClassName: "!align-top !px-2",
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
                <div
                  className="w-fit flex gap-2 items-center"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleClick(e);
                   // router.push(`/app/tickets/${item?._id}`);
                  }}
                >
                  {item?.creatorUserDetails?.logo && (
                    <Avatar
                      sx={{
                        width: 28,
                        height: 28,
                        "& .MuiAvatar-root": { background: themeColors.SecondaryHoverBtnColor },
                      }}
                      alt=""
                      src={item?.creatorUserDetails?.logo?.split(":").slice(1).join(":")}
                    />
                  )}
                  {!item?.creatorUserDetails?.logo &&
                    item?.creatorUserDetails?.nachname &&
                    item?.creatorUserDetails?.vorname && (
                      <div className="flex justify-center items-center w-7 h-7 rounded-full bg-SecondaryHoverBtnColor">
                        <span className={`text-colorD91A32 text-[10px] font-semibold interFonts`}>
                          {getInitials(
                            item?.creatorUserDetails.vorname as string,
                            item?.creatorUserDetails.nachname as string
                          )}
                        </span>
                      </div>
                    )}
                  {!item?.creatorUserDetails?.logo &&
                    !item?.creatorUserDetails?.nachname &&
                    !item?.creatorUserDetails?.vorname && (
                      <div className="flex justify-center items-center w-7 h-7 rounded-full bg-SecondaryHoverBtnColor">
                        <Avatar
                          sx={{
                            width: 28,
                            height: 28,
                            "& .MuiAvatar-root": { background: themeColors.SecondaryHoverBtnColor },
                          }}
                          alt=""
                          src={item?.creatorUserDetails?.logo?.split(":").slice(1).join(":")}
                        />
                      </div>
                    )}
                    <div className="whitespace-nowrap overflow-hidden text-ellipsis max-w-[5ch]"  onClick={(e) => {
                      setEdit({
                        ...edit,
                        isEdit: { editFor: "creator", editForId: item._id },
                      });
                    }}>
                  {item?.creatorId?.email || item?.deviatedCreatorId?.email || "N/A"}
                  </div>
                </div>
                {edit.hoverEditCreator && item._id === edit.id && edit.id !== edit?.isEdit?.editForId && (
                  <span
                    className={`absolute top-[50%] translate-y-[-50%] right-[-12px]`}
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
                                userDetails: {
                                  nachname: AuthState.userData?.nachname,
                                  vorname: AuthState.userData?.vorname,
                                  logo: AuthState.userData?.logo,
                                },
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
      key: "ownerId.email",
      sortable: true,
      sortOrder: "ascending",
      thClassName: "whitespace-wrap !px-2",
      tdClassName: "!align-top !px-2",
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
              e.stopPropagation();
              handleAssigneeClick(e);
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
                <div
                  className="w-fit flex gap-2 items-center"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAssigneeClick(e);
                  }}
                >
                  {item?.ownerUserDetails?.logo && (
                    <Avatar
                      sx={{
                        width: 28,
                        height: 28,
                        "& .MuiAvatar-root": { background: themeColors.SecondaryHoverBtnColor },
                      }}
                      alt=""
                      src={item?.ownerUserDetails?.logo?.split(":").slice(1).join(":")}
                    />
                  )}
                  {!item?.ownerUserDetails?.logo &&
                    item?.ownerUserDetails?.nachname &&
                    item?.ownerUserDetails?.vorname && (
                      <div className="flex justify-center items-center w-7 h-7 rounded-full bg-SecondaryHoverBtnColor">
                        <span className={`text-colorD91A32 text-[10px] font-semibold interFonts`}>
                          {getInitials(
                            item?.ownerUserDetails.vorname as string,
                            item?.ownerUserDetails.nachname as string
                          )}
                        </span>
                      </div>
                    )}
                  {!item?.ownerUserDetails?.logo &&
                    !item?.ownerUserDetails?.nachname &&
                    !item?.ownerUserDetails?.vorname && (
                      <div className="flex justify-center items-center w-7 h-7 rounded-full bg-SecondaryHoverBtnColor">
                        <Avatar
                          sx={{
                            width: 28,
                            height: 28,
                            "& .MuiAvatar-root": { background: themeColors.SecondaryHoverBtnColor },
                          }}
                          alt=""
                          src={item?.ownerUserDetails?.logo?.split(":").slice(1).join(":")}
                        />
                      </div>
                    )}
                    <div className="whitespace-nowrap overflow-hidden text-ellipsis max-w-[5ch]" onClick={(e) => {
                      setEdit({
                        ...edit,
                        isEdit: { editFor: "assignee", editForId: item?._id },
                      });
                    }}>
                  {item?.ownerId?.email || "N/A"}
                  </div>
                </div>
                {edit.hoverEditAssignee && item?._id === edit.id && edit.id !== edit.isEdit.editForId && (
                  <span
                    className={`absolute top-[50%] translate-y-[-50%] right-[-12px]`}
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
                                userDetails: {
                                  nachname: AuthState.userData?.nachname,
                                  vorname: AuthState.userData?.vorname,
                                  logo: AuthState.userData?.logo,
                                },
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
      header: "Status",
      key: "status",
      thClassName: "whitespace-nowrap !px-2",
      tdClassName:"!align-top !px-2",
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
            value={getGermanWord(item?.status)}
            bgColor={themeColors.SecondaryBtnColor}
            textColor={themeColors.color0E0E0E}
            filterButtonDesignProps={{
              paddingLeft: "12px !important",
              paddingRight: "28px !important",
              paddingVertical: "5.5px",
              fontSize: "14px",
              iconColor: themeColors.color0E0E0E,
              svgMarginRight: "0px"
            }}
            onChange={(e) => {
              handleTicketStatus(item?._id, e.target.value);
            }}
            options={[
              { label: "Offen", value: "open" },
              { label: "Bearbeitet", value: "in_progress" },
              { label: "Wiedervorlage", value: "follow_up" },
              { label: "Archiviert", value: "archived" },
              { label: "Geschlossen", value: "closed" },
              { label: "Rückgestellt", value: "discussion" },
            ]}
          />
        ),
    },
    {
      header: "Erstelldatum",
      key: "createdAt",
      thClassName: "whitespace-nowrap !px-2",
      tdClassName: "whitespace-nowrap !align-top !px-2",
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
      header: "Wiedervorlage",
      key: "followUpDate",
      thClassName: "whitespace-nowrap !px-2",
      tdClassName: "whitespace-nowrap !align-top !px-2",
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
              <span>N/A</span>
            )
          }
        </div>
      ),
    },
  ];

  return (
    <div className="mt-8 w-[92vw] md:w-full overflow-x-auto">
      <Table columns={columns} data={ticketList} />
    </div>
  );
};

export default TicketListTable;
