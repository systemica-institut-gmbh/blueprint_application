import { TicketStatusEnum } from "@blueprint/shared/interfaces/ticketInterface";
import { Dispatch, SetStateAction, MutableRefObject } from "react";

export interface ITicket {
  _id: string;
  ticketId: string;
  title: string;
  creatorId: {
    email: string;
    _id: string;
  };
  replyEmail: string;
  body: string;
  subject: string;
  status: TicketStatusEnum;
  followUpDate: string;
  ownerId?: {
    _id: string;
    email: string;
    userRole: number;
  };
  deviatedCreatorId?: {
    _id: string;
    email: string;
    tel: string;
  };
  categoryId: {
    _id: string;
    name: string;
  };
  [key: `idField${number}`]: string | undefined;
  classification1Id?: {
    name: string;
  };
  classification2Id?: {
    name: string;
  };
  classification3Id?: {
    name: string;
  };
  classification4Id?: {
    name: string;
  };
  classification5Id?: {
    name: string;
  };
  creatorUserDetails: {
    vorname: string;
    nachname: string;
    logo: string;
  };
  ownerUserDetails: {
    vorname: string;
    nachname: string;
    logo: string;
  };
  createdAt: string;
  attachments?: [{ fileName: string; size: string; url: string; _id: string }];
}

export interface IMessage {
  _id: string;
  messageHtml: string;
  messageType: string;
  createdAt: string;
  repliedBy: {
    email: string;
    userRole?: number;
  };
  userDetails: {
    vorname: string;
    nachname: string;
    logo: string;
  };
}

export interface INote {
  _id: string;
  noteHtml: string;
  creator: {
    email: string;
  };
  createdAt: string;
}

export interface IOwnerUserDropDown {
  label: string;
  value: string;
  userDetails: any;
}

export interface TicketCountByStatus {
  total: number;
  open: number;
  inProgress: number;
  followUp: number;
  closed: number;
  archived: number;
  discussion: number;
}

export interface TicketCountState {
  totalTicketsByStatus: TicketCountByStatus;
  ownersTicketsByStatus: TicketCountByStatus;
  loading: boolean;
  error: string | null;
}

export interface TicketCountAction {
  type:
    | "FETCH_TICKET_STATS_SUCCESS"
    | "FETCH_TICKET_STATS_ERROR"
    | "RESET_TICKET_STATS";
  payload?: {
    totalTicketsByStatus?: TicketCountByStatus;
    ownersTicketsByStatus?: TicketCountByStatus;
    error?: string;
  };
}

export interface TicketContextType {
  state: TicketCountState;
  dispatch: React.Dispatch<TicketCountAction>;
}

export interface TicketProviderProps {
  children: React.ReactNode;
}

export interface TimeKeeping {
  _id: string;
  description: string;
  timeMs: string;
  date:string;
  userId: {
    _id: string;
    email: string;
    userRole: number;
    roleId: string;
  };
  updatedAt: string;
  userDetails: {
    vorname: string;
    nachname: string;
    logo:string;
  }
}

export interface TableColumn {
  header: string;
  key?: string;
  editable?: boolean;
  render?: (item: any) => JSX.Element;
  thClassName?: string;
  tdClassName?: string;
  dropdownOptions?: string[];
  onDropdownChange?: (selectedOption: string) => void;
  sortable?: boolean;
  sortOrder?: "ascending" | "descending";
}
export interface TicketListTableProps {
  getUsers: (search: string) => Promise<void>;
  fetchData: () => void; // Adjust the type of fetchData as needed
  users: Array<{ label: string; value: string; userDetails: any }>;
  userAndAnonUsers: Array<{ label: string; value: string; userDetails: any }>; // Adjust the type based on your data structure
  ticketList: Array<any>; // Adjust the type based on your ticket list structure
}

export interface TicketTablePersonProps {
  edit: any;
  setEdit: (edit: any) => void;
  handleClick:(event: React.MouseEvent<HTMLElement>) => void;
  getInitials: (name: string, surname: string) => string;
  creatorRef: MutableRefObject<HTMLDivElement | null>;
  anchor: HTMLElement | null;
  searchCreator: string;
  userAndAnonUsers: any[];
  handleAssignTicketOwner: (owner: string) => void;
  setSearchAssignee: (assignee: string) => void;
  setAssigneeAnchor: (anchor: HTMLElement | null) => void;
  searchAssignee: string;
  users: any[];
  assigneeRef: MutableRefObject<HTMLDivElement | null>;
  assigneeAnchor: HTMLElement | null;
  assigneeOpen: boolean;
  themeColors: any;
  AuthState: any;
  open: boolean;
  updateCreator: (value: any) => void;
  setSearchCreator: (search: string) => void;
  setAnchor: React.Dispatch<React.SetStateAction<HTMLElement | null>>;
  handleAssigneeClick: (event: React.MouseEvent<HTMLElement>) => void;
}
export interface TicketDetailsRightSidebarProps {
  ticket: ITicket | null;
  userAndAnonUsers: {
    label: string;
    value: string;
    userDetails: {
      vorname: string;
      nachname: string;
      logo: string;
    };
  }[];
  users: {
    label: string;
    value: string;
    userDetails: {
      vorname: string;
      nachname: string;
      logo: string;
    };
  }[];
  categories: { label: string; value: string }[];
  timeKeepings: TimeKeeping[];
  isTimeKeeping: boolean;
  setIsTimeKeeping: any;
  fetchData: () => Promise<void>;
  fetchTicketTimeKeepings: () => Promise<void>;
  handleAssignTicketOwner: (ownerId: string) => Promise<void>;
  handleCategoryChange: (categoryId: string) => Promise<void>;
  getUsers: (search: string) => Promise<void>;
  updateCreator: ({ value, ticketId }: { value: string | null; ticketId?: string }) => Promise<void>;
  updateTicketIdName: () => Promise<void>;
  setEditOrDelete: Dispatch<
    SetStateAction<{
      from: string;
      timeKeepingId?: string | undefined;
      action: string;
    }>
  >; // Replace `any` with actual type if possible
  editOrDelete: any; // Replace `any` with actual type if possible
  ticketId: string;
  setTicketId: Dispatch<SetStateAction<string>>;
  timeKeepingDescription: string;
  setTimeKeepingDescription: Dispatch<SetStateAction<string>>;
  timekeepingHour: string | null,
  setTimeKeepingHour: Dispatch<SetStateAction<string | null>>;
  timekeepingDate: string | null,
  setTimekeepingDate: Dispatch<SetStateAction<string | null>>;
  updateTimekeeping: () => Promise<void>;
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  agreeModel: () => Promise<void>;
  closeModel: () => void;
  deleteId: string | null;
  setDeleteId: Dispatch<SetStateAction<string | null>>;
}

export interface TicketProperty {
  _id: string;
  value: any; // Replace `any` with the correct type if known
  readOnly: boolean; // Assuming this is a boolean, you can adjust the type
}