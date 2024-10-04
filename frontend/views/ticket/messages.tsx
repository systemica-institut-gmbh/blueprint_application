import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { AxiosError } from "axios";
import { useCallback, useEffect, useState } from "react";
import { getTicketMessagesById } from "services/ticket/ticketService";
import MessageBox from "./messageBox";
import { IMessage, ITicket } from "@shared/interfaces/ticketInterface";
import MessageReplyBox from "./messageReplyBox";
import TablePagination from "@blueprint/frontend/components/tablePagination/tablePagination";
import { UserSettingValues } from "@blueprint/shared/interfaces/userInterface";

export default function TicketMessages({
  ticket,
  id,
  isInternalComments,
  isAnlagen,
  creatorDetails,
}: {
  ticket: Omit<ITicket, "creatorId"> | null;
  id?: string;
  isInternalComments?: boolean;
  isAnlagen?: boolean;
  creatorDetails?: UserSettingValues | null;
}) {
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [hiddenMessages, setHiddenMessages] = useState<Set<string>>(new Set());
  const [page, setPage] = useState({ pagenum: 1, total: 0 });

  /**
   * Fetches CMS list data with pagination and search query.
   * @param {number} pagenum - The page number to fetch.
   */
  const fetchData = useCallback(
    async (pagenum: number = 1) => {
      if (!id) return;
      try {
        const response = await getTicketMessagesById(pagenum, process.env.NEXT_PUBLIC_PAGINATION_LIMIT, id);
        const responseData = response?.data?.data;

        if (response?.status === 200) {
          setMessages(responseData?.list);
          setPage({
            pagenum: responseData?.page,
            total: responseData?.totalCount,
          });
        }
      } catch (error) {
        errorResponseApiHandler(error as AxiosError);
      }
    },
    [id]
  );

  useEffect(() => {
    fetchData();
  }, [fetchData]);
  const toggleMessageVisibility = (messageId: string): void => {
    console.log("Toggling visibility for message ID:", messageId);
    setHiddenMessages((prevHiddenMessages) => {
      const updatedHiddenMessages = new Set(prevHiddenMessages);
      if (updatedHiddenMessages.has(messageId)) {
        updatedHiddenMessages.delete(messageId);
      } else {
        updatedHiddenMessages.add(messageId);
      }
      return updatedHiddenMessages;
    });
  };

  return (
    <>
      <div className={`${messages?.filter((m: IMessage) => m?.messageType === "internal_comment").length ? "border-y" : ""} xl:h-[22vh] 2xl:h-[36dvh]  mb-6 custom-scrollbar overflow-auto`}>
        {!isInternalComments && (
          <MessageBox
            creatorDetails={creatorDetails}
            isAnlagen={isAnlagen}
            isMessageAvailable={messages?.length ? true : false}
            ticket={ticket}
            replyEmail={ticket?.replyEmail}
            toggleVisibility={toggleMessageVisibility}
          />
        )}
        {!isAnlagen &&
          (isInternalComments
            ? messages
                ?.filter((m: IMessage) => m?.messageType === "internal_comment")
                .map((message: IMessage, index: number, allmessages: IMessage[]) =>
                  !hiddenMessages.has(message._id) ? (
                    <MessageBox
                      isMessageAvailable={messages?.length ? true : false}
                      messagesCount={allmessages?.length}
                      index={index}
                      key={message?._id}
                      message={message}
                      fetchData={fetchData}
                      replyEmail={ticket?.replyEmail}
                      toggleVisibility={toggleMessageVisibility}
                    />
                  ) : null
                )
            : messages?.map((message: IMessage, index: number, allmessages: IMessage[]) =>
                !hiddenMessages.has(message._id) ? (
                  <MessageBox
                    isMessageAvailable={messages?.length ? true : false}
                    messagesCount={allmessages?.length}
                    index={index}
                    key={message?._id}
                    message={message}
                    fetchData={fetchData}
                    replyEmail={ticket?.replyEmail}
                    toggleVisibility={toggleMessageVisibility}
                  />
                ) : null
              ))}
      </div>
      {ticket?.status !== "closed" && <MessageReplyBox id={id} fetchData={fetchData} />}
    </>
  );
}
