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
  createdAt: string;
  attachments?: [{fileName: string, size: string, url: string, _id: string}]
}

export interface IMessage {
    _id: string;
    messageHtml: string;
    messageType: string;
    createdAt: string;
    repliedBy: {
        email: string
    }
}

export interface INote {
    _id: string;
    noteHtml: string;
    creator: {
        email: string
    }
    createdAt: string;
}

export interface IOwnerUserDropDown {
  label: string;
  value: string;
}