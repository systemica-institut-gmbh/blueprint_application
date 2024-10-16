import { TicketStatusEnum } from "@blueprint/shared/interfaces/ticketInterface";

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
  timeMs: number;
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