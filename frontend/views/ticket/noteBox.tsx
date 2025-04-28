"use client";

import { useContext, useState } from "react";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import DeleteConfirmation from "./deleteConfirmation";
import { deleteTicketNote } from "@blueprint/frontend/services/ticket/ticketService";
import { DeleteIcon } from "@blueprint/frontend/components/icons/icons";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { INote } from "@blueprint/shared/interfaces/ticket/ticketInterface";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import { AuthContext } from "context/auth.context";

export default function NoteBox({
  note,
  fetchData,
}: {
  note: INote;
  fetchData: () => void;
}) {
  const router = useRouter();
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
      const response = await deleteTicketNote(deleteId);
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
  return (
    <div className="border p-4">
      {open ? (
        <>
          <DeleteConfirmation
            agreeModel={agreeModel}
            closeModel={closeModel}
            label=""
          />
        </>
      ) : (
        <>
          <p className="text-sm mb-2 font-bold flex gap-1 flex-wrap">
            Created by{" "}
            <span className="whitespace-nowrap text-ellipsis overflow-hidden w-full block">
              {note?.creator?.email}
            </span>
          </p>
          <p
            className="text-sm"
            style={{ color: themeColors?.color707070 }}
            dangerouslySetInnerHTML={{ __html: note?.noteHtml || "" }}
          />
          <div className="flex justify-between text-sm mt-2">
            <span>
              {new Intl.DateTimeFormat("de-DE", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                hour12: false,
              }).format(new Date(note?.createdAt))}
            </span>
            {AuthState.roleData?.roleType !== 3 && (
              <DeleteIcon
                className="w-4"
                cursor="pointer"
                color={themeColors?.colorD91A32}
                onClick={() => {
                  setOpen(true);
                  setDeleteId(note?._id);
                }}
              />
            )}
          </div>
        </>
      )}
    </div>
  );
}
