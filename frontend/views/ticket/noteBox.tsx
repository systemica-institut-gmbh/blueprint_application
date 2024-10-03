import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import { DeleteIcon } from "@blueprint/frontend/components/icons/icons";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { INote } from "@shared/interfaces/ticketInterface";
import { AxiosError } from "axios";
import { themeColors } from "constants/colorCodes";
import { AuthContext } from "context/auth.context";
import { useContext, useState } from "react";
import {
  deleteTicketNote,
} from "services/ticket/ticketService";

export default function NoteBox({
  note,
  fetchData,
}: {
  note: INote;
  fetchData: () => void;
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
      const response = await deleteTicketNote(deleteId);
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
    <div className="border p-4">
      {open ? (
        <>
          <div className={`interFonts text-color0E0E0E text-lg font-bold mb-2`}>
            Are you sure?
          </div>
          <div className={`interFonts text-color707070 text-sm font-normal`}>
            Are you sure you want to delete this note?
          </div>
          <div className="pt-3 flex flex-wrap gap-x-3">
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
