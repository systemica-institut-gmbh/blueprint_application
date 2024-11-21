import { AuthContext } from "context/auth.context";
import { useContext } from "react";
import { updateFollowUpDate } from "services/ticket/ticketService";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { AxiosError } from "axios";
import { PencilIcon } from "@blueprint/frontend/components/icons/icons";
import OutsideClickHandler from "components/outsideClickHandler/outsideClickHandler";
import { themeColors } from "constants/colorCodes";
import SingleDatePicker from "@blueprint/frontend/components/datePicker/singleDatePicker";
import EditCalendarIcon from "@mui/icons-material/EditCalendar";
interface FollowUpProps {
  ticket: {
    _id: string;
    status: string;
    followUpDate: string;
  };
  fetchData: () => void;
  editOrDelete: {
    from: string;
    action: string;
  };
  setEditOrDelete: React.Dispatch<
    React.SetStateAction<{ from: string; action: string }>
  >;
}
export const FollowUp: React.FC<FollowUpProps> = ({
  ticket,
  fetchData,
  editOrDelete,
  setEditOrDelete,
}) => {
  const { state: AuthState } = useContext(AuthContext) || {
    state: { roleData: null }, // Initialize roleData with null
  };
  const handleFollowUpDate = async (ticketId: string, followUpDate: string) => {
    try {
      const response = await updateFollowUpDate(ticketId, followUpDate);
      if (response?.status === 200) {
        fetchData();
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    }
  };
  const formatDateToDMY = (dateString: string | null): string => {
    if (!dateString) return ""; // Handle null date
    const date = new Date(dateString); // Convert the string to a Date object
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-indexed
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };
  const handleDateChange = (value: string | null) => {
    handleFollowUpDate(ticket?._id as string, value ?? ""); // Pass the formatted date string or empty string
  };

  return (
    <div>
      <div className="grid space-x-5 items-center grid-cols-4 gap-24">
        <span>Wiedervorlage</span>
        {editOrDelete.from === "followup" && editOrDelete.action === "edit" ? (
          <div className="col-span-3">
            <OutsideClickHandler
              onOutsideClick={() => {
                setEditOrDelete!({ from: "", action: "" });
              }}
            >
              {AuthState?.roleData?.roleType === 3 ? (
                <>
                  <div className="p-4 space-y-2">
                    <p className="capitalize">
                      Status: {ticket?.status?.replace(/_/g, " ")}
                    </p>
                    {ticket?.status === "follow_up" && ticket?.followUpDate && (
                      <p className="capitalize">
                        Follow Up:{" "}
                        {new Intl.DateTimeFormat("en-GB", {
                          day: "2-digit",
                          month: "2-digit",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                          hour12: false,
                        }).format(new Date(ticket?.followUpDate || new Date()))}
                      </p>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <div className="px-4 py-2">
                    <SingleDatePicker
                      value={ticket?.followUpDate ? ticket.followUpDate : null} // Follow-up date in 'YYYY-MM-DD' format
                      onDateChange={handleDateChange} // Handle the date change with string | null
                      reservedDates={[]} // Reserved dates if needed
                      error={false}
                      label="Wiedervorlage"
                      customFormat={true}
                      errorMessage=""
                      icon={
                        <EditCalendarIcon
                          sx={{
                            "&.MuiSvgIcon-root": {
                              color: themeColors.FilledInputInputLabelColor,
                              marginTop: "6px",
                              paddingLeft:"5px"
                            },
                          }}
                        />
                      }
                    />
                  </div>
                </>
              )}
            </OutsideClickHandler>
          </div>
        ) : (
          <div className="flex space-x-2 col-span-3 items-center pl-5">
            <span
              className="whitespace-nowrap overflow-hidden text-ellipsis max-w-[70%] text-color707070"
              onClick={() => {
                setEditOrDelete!({ from: "followup", action: "edit" });
              }}
            >
                     {ticket?.followUpDate ? (
                          (() => {
                            const dateParts = ticket?.followUpDate.split("-");
                            const date = new Date(
                              Date.UTC(
                                parseInt(dateParts[0]),
                                parseInt(dateParts[1]) - 1,
                                parseInt(dateParts[2])
                              )
                            );
                            return new Intl.DateTimeFormat("de-DE", {
                              day: "2-digit",
                              month: "2-digit",
                              year: "numeric",
                            }).format(date);
                          })()
                        ) : (
                          <span className="text-color707070">N/A</span>
                        )}
            </span>
            <span className="cursor-pointer">
              <PencilIcon
                color={themeColors.colorD91A32}
                className="w-[14px] h-[14px]"
                cursor="pointer"
                onClick={() => {
                  setEditOrDelete!({ from: "followup", action: "edit" });
                }}
              />
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
