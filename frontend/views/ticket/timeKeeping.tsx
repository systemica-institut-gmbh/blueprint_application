"use client";

import React, { Fragment, useState } from "react";
import { Avatar } from "@mui/material";
import DeleteConfirmation from "./deleteConfirmation";
import TimeKeepingForm from "./timeKeepingForm";
import Box from "./box";
import OutsideClickHandler from "@blueprint/frontend/components/outsideClickHandler/outsideClickHandler";
import {
  ITicket,
  TicketDetailsRightSidebarProps,
} from "@blueprint/shared/interfaces/ticket/ticketInterface";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import {
  DeleteIcon,
  PencilIcon,
} from "@blueprint/frontend/components/icons/icons";
import ButtonDashed from "@blueprint/frontend/components/button/buttonDashed";
import SingleDatePicker from "@blueprint/frontend/components/datePicker/singleDatePicker";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";

const TimeKeeping: React.FC<Partial<TicketDetailsRightSidebarProps>> = ({
  timeKeepings,
  deleteId,
  open,
  closeModel,
  agreeModel,
  editOrDelete,
  timeKeepingDescription,
  setTimeKeepingDescription,
  timekeepingHour,
  setTimeKeepingHour,
  timekeepingDate,
  setTimekeepingDate,
  setEditOrDelete,
  updateTimekeeping,
  ticket,
  setIsTimeKeeping,
  setOpen,
  isTimeKeeping,
  setDeleteId,
  fetchTicketTimeKeepings,
}) => {
  const getInitials = (vorname: string, nachname: string): string => {
    return vorname && nachname
      ? (vorname?.charAt(0).toUpperCase() || "") +
          (nachname.charAt(0).toUpperCase() || "")
      : "";
  };
  const handleTimekeepingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setTimeKeepingHour!(value);
    validateTimekeepingHour(value); // Validate the input as it changes
  };
  const [hasError, setHasError] = useState(false);
  const formatDateToDMY = (dateString: string | null): string => {
    if (!dateString) return ""; // Handle null date
    const date = new Date(dateString); // Convert the string to a Date object
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-indexed
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };
  const validateTimekeepingHour = (value: string) => {
    const timeFormat = /^(?:[0-1]?\d|2[0-3]):[0-5]\d$/; // Regex for hh:mm format
    if (!value.match(timeFormat)) {
      setHasError(true); // Set error state if format is invalid
    } else {
      setHasError(false); // Clear error if valid
    }
  };
  return (
    <>
      <Box
        style={{ background: themeColors.colorF3F3F3 }}
        title="Bearbeitungshistorie"
      />
      {timeKeepings && timeKeepings.length > 0 && (
        <Box>
          <div className="space-y-3 flex flex-col">
            {timeKeepings?.map((timeKeeping) => (
              <Fragment key={timeKeeping?._id}>
                {deleteId === timeKeeping?._id &&
                open &&
                agreeModel &&
                closeModel ? (
                  <DeleteConfirmation
                    agreeModel={agreeModel}
                    closeModel={closeModel}
                    label=""
                  />
                ) : editOrDelete.from === "timekeeping" &&
                  editOrDelete.action === "edit" &&
                  editOrDelete.timeKeepingId === timeKeeping?._id ? (
                  <div className="space-y-4 p-4">
                    <TextInput
                      label="Description"
                      multiline
                      rows={3}
                      fullWidth
                      value={timeKeepingDescription}
                      onChange={(e) =>
                        setTimeKeepingDescription &&
                        setTimeKeepingDescription(e.target.value)
                      }
                    />
                    <SingleDatePicker
                      value={timekeepingDate}
                      customFormat={true}
                      onDateChange={(value: string | null) =>
                        setTimekeepingDate && setTimekeepingDate(value)
                      }
                      reservedDates={[]}
                      error={false}
                      errorMessage=""
                      label="Date"
                    />
                    <TextInput
                      label="Zeiterfassung(hh:mm)"
                      value={timekeepingHour}
                      fullWidth
                      error={hasError} // Pass error state to TextInput
                      helperText={
                        hasError ? "Time must be in hh:mm format" : ""
                      }
                      onChange={handleTimekeepingChange}
                    />
                    <ButtonPrimary
                      text="Update"
                      onClick={updateTimekeeping}
                      type="submit"
                      classes="w-full"
                    />
                    <ButtonSecondary
                      text="Cancel"
                      onClick={() =>
                        setEditOrDelete!({
                          from: "",
                          action: "",
                          timeKeepingId: "",
                        })
                      }
                      type="submit"
                      classes="w-full"
                    />
                  </div>
                ) : (
                  <div className="border p-4 space-y-2">
                    <div className="grid grid-cols-[35%_65%] items-center gap-8">
                      <div className="text-color3C3C3C">Bearbeiter</div>
                      <div className="flex items-center space-x-2">
                        {timeKeeping?.userDetails?.logo ? (
                          <Avatar
                            sx={{ width: 24, height: 24 }}
                            alt=""
                            src={timeKeeping?.userDetails?.logo
                              ?.split(":")
                              .slice(1)
                              .join(":")}
                          />
                        ) : (
                          <div className="flex items-center justify-center w-6 h-6 rounded-full bg-SecondaryHoverBtnColor">
                            <span className="text-colorD91A32 text-xl font-semibold">
                              {getInitials(
                                timeKeeping?.userDetails?.vorname,
                                timeKeeping?.userDetails?.nachname
                              )}
                            </span>
                          </div>
                        )}
                        <div className="text-ellipsis whitespace-nowrap overflow-hidden max-w-[6ch] text-color707070">
                          {timeKeeping?.userId?.email}
                        </div>
                        <span className="cursor-pointer">
                          <PencilIcon
                            color={themeColors.colorD91A32}
                            className="w-[14px] h-[14px]"
                            cursor="pointer"
                            onClick={() => {
                              setEditOrDelete!({
                                from: "timekeeping",
                                action: "edit",
                                timeKeepingId: timeKeeping._id,
                              });
                              setTimeKeepingDescription!(
                                timeKeeping.description
                              );
                              setTimeKeepingHour!(timeKeeping?.timeMs);
                              setTimekeepingDate!(timeKeeping?.date);
                              setIsTimeKeeping(false);
                            }}
                          />
                        </span>
                        <span className="cursor-pointer">
                          <DeleteIcon
                            color={themeColors.colorD91A32}
                            className="w-[14px]"
                            cursor="pointer"
                            onClick={() => {
                              setOpen!(true);
                              setDeleteId!(timeKeeping?._id);
                            }}
                          />
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-[35%_65%] items-center gap-8">
                      <div className="text-color3C3C3C">Datum</div>
                      <div className="text-color707070">
                        {timeKeeping?.date ? (
                          (() => {
                            const dateParts = timeKeeping?.date.split("-");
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
                      </div>
                    </div>

                    <div className="grid grid-cols-[35%_65%] items-center gap-8">
                      <div className="text-color3C3C3C">Dauer</div>
                      <div className="text-color707070">
                        {timeKeeping?.timeMs}
                      </div>
                    </div>

                    <div className="grid grid-cols-[35%_65%] items-center gap-8">
                      <div className="text-color3C3C3C">Kurzbeschrieb</div>
                      <div className="text-color707070">
                        {timeKeeping?.description}
                      </div>
                    </div>
                  </div>
                )}
              </Fragment>
            ))}
          </div>
        </Box>
      )}
      {isTimeKeeping && (
        <OutsideClickHandler
          onOutsideClick={() => {
            setIsTimeKeeping(false);
          }}
        >
          <Box>
            <TimeKeepingForm
              setIsTimeKeeping={setIsTimeKeeping}
              ticket={ticket as ITicket}
              fetchData={fetchTicketTimeKeepings ?? (() => {})}
            />
          </Box>
        </OutsideClickHandler>
      )}

      {!isTimeKeeping &&
        editOrDelete.form !== "timekeeping" &&
        editOrDelete.action !== "edit" && (
          <ButtonDashed
            onClick={() => setIsTimeKeeping(true)}
            text="Neuen Eintrag hinzufügen"
            containerClasses={`${timeKeepings!.length && "mt-4"}`}
          />
        )}
    </>
  );
};

export default TimeKeeping;
