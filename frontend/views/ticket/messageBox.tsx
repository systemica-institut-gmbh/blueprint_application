import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import { EyeIcon } from "@blueprint/frontend/components/icons/icons";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { IMessage, ITicket } from "@shared/interfaces/ticketinterface";
import { AxiosError } from "axios";
import { themeColors } from "constants/colorCodes";
import { AuthContext } from "context/auth.context";
import { useContext, useState } from "react";
import { deleteTicketMessage } from "services/ticket/ticketService";

export default function MessageBox({
  ticket,
  message,
  fetchData,
  replyEmail,
  toggleVisibility,
  index,
  messagesCount,
  isMessageAvailable,
}: {
  ticket?: Omit<ITicket, "creatorId"> | null;
  message?: IMessage;
  fetchData?: () => void;
  replyEmail?: string;
  toggleVisibility?: (messageId: string) => void;
  index?: number;
  messagesCount?: number;
  isMessageAvailable?: boolean
}) {
  const { state: AuthState } = useContext(AuthContext) || {
    state: { roleData: null }, // Initialize roleData with null
  };
  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const closeModel = () => {
    setOpen(false);
    setDeleteId(null);
  };

  const agreeModel = async () => {
    if (!deleteId) return;
    try {
      const response = await deleteTicketMessage(deleteId);
      if (response?.status === 200) {
        setOpen(false);
        setDeleteId(null);
        fetchData && fetchData();
        toast.custom(<Toast message={response?.data?.message} />);
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    }
  };

  return (
    // <div className={`border p-3 mb-4 ${message?.messageType === 'internal_comment' ? 'bg-gray-200' : ''}`} style={{ borderColor: themeColors.colorD6D8DC }}>
    //   {open ?
    //     <>
    //       <div className={`interFonts text-color0E0E0E text-xl font-bold pb-4`}>
    //         Are you sure?
    //       </div>
    //       <div className={`interFonts text-color707070 text-base font-normal`}>
    //         Are you sure you want to delete this message?
    //       </div>
    //       <div className="pt-4 flex gap-x-2">
    //         <ButtonSecondary type="button" classes="text-xs !px-2 !py-1 !h-[28px]" text="Cancel" onClick={closeModel} />
    //         <ButtonPrimary type="button" classes="text-xs !px-2 !py-1 !h-[28px]" text="Delete" onClick={agreeModel} />
    //       </div>
    //     </>
    //      : <>
    //       <div className="flex items-center mb-1 gap-3">
    //         <svg width="50" height="50" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
    //           <path d="M10 18C14.1421 18 17.5 14.6421 17.5 10.5C17.5 6.35786 14.1421 3 10 3C5.85786 3 2.5 6.35786 2.5 10.5C2.5 14.6421 5.85786 18 10 18Z" stroke="#707070" strokeLinecap="round" strokeLinejoin="round"></path>
    //           <path d="M10 13C11.7259 13 13.125 11.6009 13.125 9.875C13.125 8.14911 11.7259 6.75 10 6.75C8.27411 6.75 6.875 8.14911 6.875 9.875C6.875 11.6009 8.27411 13 10 13Z" stroke="#707070" strokeLinecap="round" strokeLinejoin="round"></path>
    //           <path d="M4.98438 16.0761C5.45516 15.1505 6.17291 14.3732 7.05815 13.8303C7.94339 13.2874 8.9616 13 10.0001 13C11.0385 13 12.0567 13.2874 12.942 13.8303C13.8272 14.3732 14.545 15.1505 15.0158 16.0761" stroke="#707070" strokeLinecap="round" strokeLinejoin="round"></path>
    //         </svg>
    //         <div className="text-[0.85em]">
    //           {ticket?.replyEmail && <p className="font-medium">{ticket?.replyEmail}</p>}
    //           {message?.messageType && <p className="text-sm"><span className="capitalize">{message?.messageType.replace(/_/g, ' ')}</span> {'<' + (message?.repliedBy?.email || replyEmail) + '>'}</p>}
    //           {(ticket?.createdAt || message?.createdAt) && <span className="text-sm">{new Intl.DateTimeFormat('de-DE',
    //             {
    //               day: '2-digit',
    //               month: '2-digit',
    //               year: 'numeric',
    //               hour: '2-digit',
    //               minute: '2-digit',
    //               hour12: false,
    //             }
    //           ).format(new Date(ticket?.createdAt || message?.createdAt || ''))}</span>}
    //         </div>
    //       </div>
    //       <article className="prose prose-sm max-w-full" dangerouslySetInnerHTML={{ __html: ticket?.body || message?.messageHtml || '' }} />
    //       <div className="flex justify-end">
    //         {message && AuthState?.roleData?.roleType !== 3 && <div onClick={() => message && toggleVisibility && toggleVisibility(message._id)}><EyeIcon className="w-4" color={themeColors?.colorD91A32} /></div>}
    //       </div>
    //     </>}
    // </div>
    <div
      className={`border border-colorD6D8DC ${
        index === (messagesCount ?? 0) - 1 || !isMessageAvailable ? "border-b mb-4" : "border-b-0"
      } p-3 ${message?.messageType === "internal_comment" ? "bg-[#fafafa]" : ""}`}
    >
      {open ? (
        <>
          <div className={`interFonts text-color0E0E0E text-xl font-bold pb-4`}>Are you sure?</div>
          <div className={`interFonts text-color707070 text-base font-normal`}>
            Are you sure you want to delete this message?
          </div>
          <div className="pt-4 flex gap-x-2">
            <ButtonSecondary type="button" classes="text-xs !px-2 !py-1 !h-[28px]" text="Cancel" onClick={closeModel} />
            <ButtonPrimary type="button" classes="text-xs !px-2 !py-1 !h-[28px]" text="Delete" onClick={agreeModel} />
          </div>
        </>
      ) : (
        <div className="flex space-x-2">
          <div className="flex-shrink-0">
            <svg width="60" height="60" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M10 18C14.1421 18 17.5 14.6421 17.5 10.5C17.5 6.35786 14.1421 3 10 3C5.85786 3 2.5 6.35786 2.5 10.5C2.5 14.6421 5.85786 18 10 18Z"
                stroke="#707070"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
              <path
                d="M10 13C11.7259 13 13.125 11.6009 13.125 9.875C13.125 8.14911 11.7259 6.75 10 6.75C8.27411 6.75 6.875 8.14911 6.875 9.875C6.875 11.6009 8.27411 13 10 13Z"
                stroke="#707070"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
              <path
                d="M4.98438 16.0761C5.45516 15.1505 6.17291 14.3732 7.05815 13.8303C7.94339 13.2874 8.9616 13 10.0001 13C11.0385 13 12.0567 13.2874 12.942 13.8303C13.8272 14.3732 14.545 15.1505 15.0158 16.0761"
                stroke="#707070"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
          </div>
          <div className="flex flex-grow space-y-2 flex-col">
            <div className="flex justify-between">
              <div className="text-color3C3C3C text-sm font-bold">
                {ticket?.replyEmail && <p>{ticket?.replyEmail}</p>}
                {message?.messageType && (
                  <p>
                    <span className="capitalize">{message?.messageType.replace(/_/g, " ")}</span>{" "}
                    {"<" + (message?.repliedBy?.email || replyEmail) + ">"}
                  </p>
                )}
              </div>
              <div className="text-[#A6A6A6] text-sm flex">
                {message?.messageType === "internal_comment" && (
                  <div className="text-color3C3C3C mr-6 text-sm font-bold">INTERN</div>
                )}
                {(ticket?.createdAt || message?.createdAt) && (
                  <span className="text-sm">
                    {new Intl.DateTimeFormat("de-DE", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: false,
                    }).format(new Date(ticket?.createdAt || message?.createdAt || ""))}
                  </span>
                )}
              </div>
            </div>
            <div>
              <article
                className="prose prose-sm max-w-full"
                dangerouslySetInnerHTML={{ __html: ticket?.body || message?.messageHtml || "" }}
              />
              <div className="flex justify-end">
                {message && AuthState?.roleData?.roleType !== 3 && (
                  <div onClick={() => message && toggleVisibility && toggleVisibility(message._id)}>
                    <EyeIcon className="w-4" color={themeColors?.colorD91A32} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
