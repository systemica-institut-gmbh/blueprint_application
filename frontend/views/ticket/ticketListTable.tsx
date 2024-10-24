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
import { getExtraColumns } from "./ticketTablePersonColumns";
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
  const handleAssignTicketOwner = async (ownerId: string |null) => {
    if (!edit.isEdit.editForId || !ownerId) return;
    try {
      if(ownerId==="null"){ownerId=null}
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

    ...getExtraColumns({
      edit,
      setEdit,
      handleClick,
      getInitials,
      creatorRef,
      anchor,
      searchCreator,
      userAndAnonUsers,
      handleAssignTicketOwner,
      setSearchAssignee,
      setAssigneeAnchor,
      searchAssignee,
      users,
      assigneeRef,
      assigneeAnchor,
      assigneeOpen,
      themeColors,
      AuthState,
      open,
      updateCreator,
      setSearchCreator,
      setAnchor,
      handleAssigneeClick
    }),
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
