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
   const [isLoading, setIsLoading] = useState(false); // Track loading state
   const [hasMore, setHasMore] = useState(true);

  /**
   * Fetches CMS list data with pagination and search query.
   * @param {number} pagenum - The page number to fetch.
   */
  const fetchData = useCallback(
    async (pagenum: number = 1, scrolled: boolean = false) => {
      if (!id) return;
      try {
        setIsLoading(true);
        const response = await getTicketMessagesById(pagenum, process.env.NEXT_PUBLIC_PAGINATION_LIMIT, id);

        let responseList;
        const responseData = response?.data?.data;
        responseList = response?.data?.data?.list;

        if (response?.status === 200) {
          if (scrolled) setMessages((prev) => [...prev, ...responseList]);
          else setMessages(responseList);
          setPage({
            pagenum: responseData?.page,
            total: responseData?.totalCount,
          });
          setHasMore(responseData?.totalCount > pagenum * parseInt(process.env.NEXT_PUBLIC_PAGINATION_LIMIT || "10")); // Check if more data exists
        }
      } catch (error) {
        errorResponseApiHandler(error as AxiosError);
      } finally {
        setIsLoading(false);
        scrolled = false;
      }
    },
    [id]
  );

  const visibleMessages = messages?.filter((message) => !hiddenMessages.has(message._id));

    useEffect(() => {
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }, [hasMore, isLoading]);

    

    const handleScroll = () => {
      const scrollContainer = document.querySelector(".ticket-messages"); // Select your scrollable container

      if (scrollContainer) {
        // Check if the element exists
        const { scrollHeight, scrollTop, clientHeight } = scrollContainer;

        if (hasMore && !isLoading && scrollTop + clientHeight >= scrollHeight) {
          fetchData(page.pagenum + 1, true); // Fetch next page on scroll end
        }
      }
    };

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
      <div
        className={`${!isInternalComments ? "border-y" : ""
        } md:h-[36dvh] mb-6 ticket-messages custom-scrollbar overflow-auto`}
      >
        {!isInternalComments && (
          <MessageBox
            creatorDetails={creatorDetails}
            isAnlagen={isAnlagen}
            isMessageAvailable={visibleMessages.length > 0}
            ticket={ticket}
            replyEmail={ticket?.replyEmail}
            toggleVisibility={toggleMessageVisibility}
          />
        )}
        {!isAnlagen &&
          (isInternalComments
            ? visibleMessages
                ?.filter((m: IMessage) => m?.messageType === "internal_comment")
                .map((message: IMessage, index: number, allMessages: IMessage[]) =>
                  !hiddenMessages.has(message._id) ? (
                    <MessageBox
                      key={message?._id}
                      isMessageAvailable={visibleMessages.length > 0}
                      messagesCount={allMessages?.length}
                      index={index}
                      message={message}
                      fetchData={fetchData}
                      replyEmail={ticket?.replyEmail}
                      toggleVisibility={toggleMessageVisibility}
                    />
                  ) : null
                )
            : visibleMessages?.map((message: IMessage, index: number, allMessages: IMessage[]) =>
                !hiddenMessages.has(message._id) ? (
                  <MessageBox
                    key={message?._id}
                    isMessageAvailable={visibleMessages.length > 0}
                    messagesCount={allMessages?.length}
                    index={index}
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
