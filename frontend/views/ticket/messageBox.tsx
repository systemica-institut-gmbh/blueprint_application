"use client";

import { useState } from "react";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { Avatar } from "@mui/material";
import FileCard from "./fileCard";
import { themeInputSizes } from "@blueprint/frontend/constants/inputSizes";
import { deleteTicketMessage } from "@blueprint/frontend/services/ticket/ticketService";
import {
  IMessage,
  ITicket,
} from "@blueprint/shared/interfaces/ticket/ticketInterface";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { UserSettingValues } from "@blueprint/shared/interfaces/user/userInterface";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";

export default function MessageBox({
  ticket,
  message,
  fetchData,
  replyEmail,
  toggleVisibility,
  index,
  messagesCount,
  isMessageAvailable,
  isAnlagen,
  creatorDetails,
}: {
  ticket?: Omit<ITicket, "creatorId"> | null;
  message?: IMessage;
  fetchData?: any;
  replyEmail?: string;
  toggleVisibility?: (messageId: string) => void;
  index?: number;
  messagesCount?: number;
  isMessageAvailable?: boolean;
  isAnlagen?: boolean;
  creatorDetails?: UserSettingValues | null;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [hoverAttachment, setHoverAttachment] = useState("");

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
      errorResponseApiHandler(error as AxiosError, router);
    }
  };

  const handleDownload = async (attachmentUrl: string) => {
    const response = await fetch(attachmentUrl);
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", attachmentUrl);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const getInitials = (vorname: string, nachname: string): string => {
    return vorname && nachname
      ? (vorname?.charAt(0).toUpperCase() || "") +
          (nachname.charAt(0).toUpperCase() || "")
      : "";
  };

  return (
    <div
      className={`border border-colorD6D8DC ${isAnlagen || index === (messagesCount ?? 0) - 1 || !isMessageAvailable ? "border-b" : "border-b-0"} p-3 ${
        message?.messageType === "internal_comment" ? "bg-[#fafafa]" : ""
      } ${themeInputSizes?.InputStyle === 2 ? "rounded-[4px]" : ""}`}
    >
      {open ? (
        <>
          <div className={`interFonts text-color0E0E0E text-xl font-bold pb-4`}>
            Are you sure?
          </div>
          <div className={`interFonts text-color707070 text-base font-normal`}>
            Are you sure you want to delete this message?
          </div>
          <div className="pt-4 flex gap-x-2">
            <ButtonSecondary
              type="button"
              classes="text-xs !px-2 !py-1 !h-[28px]"
              text="Cancel"
              onClick={closeModel}
            />
            <ButtonPrimary
              type="button"
              classes="text-xs !px-2 !py-1 !h-[28px]"
              text="Delete"
              onClick={agreeModel}
            />
          </div>
        </>
      ) : (
        <div className="flex space-x-2">
          <div className="flex-shrink-0">
            {message?.userDetails?.logo && (
              <Avatar
                sx={{
                  width: 60,
                  height: 60,
                  "& .MuiAvatar-root": {
                    background: themeColors.SecondaryHoverBtnColor,
                  },
                }}
                alt=""
                src={message?.userDetails?.logo?.split(":").slice(1).join(":")}
              />
            )}
            {!message?.userDetails?.logo &&
              message?.userDetails?.nachname &&
              message?.userDetails?.vorname && (
                <div className="flex justify-center items-center w-14 h-14 rounded-full bg-SecondaryHoverBtnColor">
                  <span
                    className={`text-colorD91A32 text-xl font-semibold interFonts`}
                  >
                    {getInitials(
                      message?.userDetails.vorname as string,
                      message?.userDetails.nachname as string
                    )}
                  </span>
                </div>
              )}
            {!message?.userDetails?.logo &&
              !message?.userDetails?.nachname &&
              !message?.userDetails?.vorname && (
                <div className="flex justify-center items-center w-14 h-14 rounded-full bg-SecondaryHoverBtnColor">
                  <Avatar
                    sx={{
                      width: 60,
                      height: 60,
                      "& .MuiAvatar-root": {
                        background: themeColors.SecondaryHoverBtnColor,
                      },
                    }}
                    alt=""
                  />
                </div>
              )}
          </div>
          <div className="flex flex-grow space-y-2 flex-col">
            <div className="flex justify-between">
              <div className="text-color3C3C3C text-sm font-bold">
                {ticket?.replyEmail && <p>{ticket?.replyEmail}</p>}
                {message?.messageType && (
                  <p>
                    <span className="capitalize">
                      {message?.messageType.replace(/_/g, " ")}
                    </span>{" "}
                    {"<" + (message?.repliedBy?.email || replyEmail) + ">"}
                  </p>
                )}
              </div>
              <div className="text-[#A6A6A6] text-sm flex">
                {message?.messageType === "internal_comment" && (
                  <div className="text-color3C3C3C mr-6 text-sm font-bold">
                    INTERN
                  </div>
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
                    }).format(
                      new Date(ticket?.createdAt || message?.createdAt || "")
                    )}
                  </span>
                )}
              </div>
            </div>
            <div>
              <article
                className="prose text-color707070 prose-sm max-w-full"
                dangerouslySetInnerHTML={{
                  __html: ticket?.body || message?.messageHtml || "",
                }}
              />
              {ticket?.attachments?.length ? (
                <div className="grid grid-cols-3 gap-4 mt-5">
                  {ticket?.attachments?.map((t) =>
                    "url" in t ? (
                      <span
                        key={t._id}
                        onClick={() => handleDownload(t.url)}
                        onMouseLeave={() => setHoverAttachment("")}
                        onMouseEnter={() => setHoverAttachment(t._id)}
                      >
                        <FileCard
                          downloadIcon={hoverAttachment === t._id}
                          size={t.size}
                          fileName={t.fileName}
                          fileType={t.url}
                        />
                      </span>
                    ) : null
                  )}
                </div>
              ) : null}
            </div>
            <div>
              {message?.attachments?.length ? (
                <div className="grid grid-cols-3 gap-4 mt-5">
                  {message?.attachments?.map((t) =>
                    "url" in t ? (
                      <span
                        key={t._id}
                        onClick={() => handleDownload(t.url)}
                        onMouseLeave={() => setHoverAttachment("")}
                        onMouseEnter={() => setHoverAttachment(t._id)}
                      >
                        <FileCard
                          downloadIcon={hoverAttachment === t._id}
                          size={t.size}
                          fileName={t.fileName}
                          fileType={t.url}
                        />
                      </span>
                    ) : null
                  )}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
