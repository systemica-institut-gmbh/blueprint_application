import { TicketStatusEnum } from "@blueprint/shared/interfaces/ticketInterface";

export interface ITicket {
    _id: string;
    ticketId: string;
    title: string;
    creatorId: {
        email: string;
    }
    replyEmail: string;
    body: string;
    subject: string;
    status: TicketStatusEnum;
    createdAt: string;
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