"use client";

import { useEffect, useState } from "react";
import MessageBox from "./messageBox";
import MessageReplyBox from "./messageReplyBox";
import { themeInputSizes } from "@blueprint/frontend/constants/inputSizes";
import {
  IMessage,
  ITicket,
} from "@blueprint/shared/interfaces/ticket/ticketInterface";
import { UserSettingValues } from "@blueprint/shared/interfaces/user/userInterface";

export default function TicketMessages({
  ticket,
  id,
  isInternalComments,
  isAnlagen,
  creatorDetails,
  messages,
  page,
  fetchData,
  hasMore,
  isLoading,
}: {
  ticket: Omit<ITicket, "creatorId"> | null;
  id?: string;
  page: { pagenum: number; total: number };
  isInternalComments?: boolean;
  isAnlagen?: boolean;
  creatorDetails?: UserSettingValues | null;
  messages: IMessage[];
  fetchData: (pagenum: number, scrolled: boolean) => Promise<void>;
  hasMore: boolean;
  isLoading: boolean;
}) {
  const [hiddenMessages, setHiddenMessages] = useState<Set<string>>(new Set());

  /**
   * Fetches CMS list data with pagination and search query.
   * @param {number} pagenum - The page number to fetch.
   */

  const visibleMessages = messages?.filter(
    (message) => !hiddenMessages.has(message._id)
  );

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
        className={`${
          !isInternalComments ? "border-y" : ""
        } max-h-[36vh] xl:h-[36dvh] md:h-[36dvh] mb-6 ticket-messages custom-scrollbar overflow-auto ${
          themeInputSizes?.InputStyle === 2 ? "rounded-[4px]" : ""
        }`}
      >
        {((!isAnlagen && !isInternalComments) ||
          (isAnlagen &&
            ticket?.attachments &&
            ticket?.attachments?.length > 0)) && (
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
                .map(
                  (
                    message: IMessage,
                    index: number,
                    allMessages: IMessage[]
                  ) =>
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
            : visibleMessages?.map(
                (message: IMessage, index: number, allMessages: IMessage[]) =>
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

        <div>
          {isAnlagen &&
            !isInternalComments &&
            messages.length > 0 &&
            messages
              ?.filter(
                (m: IMessage) => m?.attachments && m?.attachments?.length > 0
              )
              .map(
                (message: IMessage, index: number, allMessages: IMessage[]) =>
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
              )}
        </div>
      </div>
      {ticket?.status !== "closed" && (
        <MessageReplyBox id={id} fetchData={fetchData} />
      )}
    </>
  );
}
