import { Avatar } from '@mui/material';
import React, { Fragment } from 'react';
import { themeColors } from "constants/colorCodes";
import { ITicket, TicketDetailsRightSidebarProps } from '@shared/interfaces/ticketInterface';
import ButtonSecondary from '@blueprint/frontend/components/button/buttonSecondary';
import ButtonPrimary from '@blueprint/frontend/components/button/buttonPrimary';
import TextInput from '@blueprint/frontend/components/textInput/textInput';
import TimeInput from '@blueprint/frontend/components/timeInput/timeInput';
import { convertToMilliseconds, msToHours } from '@shared/utils/timeConversion';
import { DeleteIcon, PencilIcon } from "@blueprint/frontend/components/icons/icons";
import TimeKeepingForm from './timeKeepingForm';
import ButtonDashed from '@blueprint/frontend/components/button/buttonDashed';
import Box from './box';

const TimeKeeping: React.FC<Partial<TicketDetailsRightSidebarProps>> = ({
  timeKeepings,
  deleteId,
  open,
  closeModel,
  agreeModel,
  editOrDelete,
  timeKeepingDescription,
  setTimeKeepingDescription,
  setTimeKeepingHour,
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
      ? (vorname?.charAt(0).toUpperCase() || "") + (nachname.charAt(0).toUpperCase() || "")
      : "";
  };
  

  return (
    <>
      <Box style={{ background: themeColors.colorF3F3F3 }} title="Bearbeitungshistorie" />
      <Box>
        <div className="flex space-y-3 flex-col">
          {timeKeepings?.map((timeKeeping) => (
            <Fragment key={timeKeeping?._id}>
              {deleteId === timeKeeping?._id && open ? (
                <div className="border-b pb-2 my-2">
                  <div className={`interFonts text-color0E0E0E text-sm font-bold mb-1`}>Are you sure?</div>
                  <div className={`interFonts text-color707070 text-xs font-normal`}>
                    Are you sure you want to delete this note?
                  </div>
                  <div className="pt-2 flex flex-wrap gap-x-3">
                    <ButtonSecondary
                      type="button"
                      classes="text-xs !px-2 !py-1 !h-[24px]"
                      text="Cancel"
                      onClick={closeModel}
                    />
                    <ButtonPrimary
                      type="button"
                      classes="text-xs !px-2 !py-1 !h-[24px]"
                      text="Delete"
                      onClick={agreeModel}
                    />
                  </div>
                </div>
              ) : editOrDelete.from === "timekeeping" &&
                editOrDelete.action === "edit" &&
                editOrDelete.timeKeepingId === timeKeeping?._id ? (
                <div>
                  <div className="space-y-4 p-4">
                    <TextInput
                      label="Description"
                      multiline
                      rows={3}
                      fullWidth
                      value={timeKeepingDescription}
                      onChange={(e) => setTimeKeepingDescription && setTimeKeepingDescription(e.target.value)}
                    />
                    <TimeInput
                      label="24 hours"
                      ampm={false}
                      defaultV={timeKeeping.timeMs}
                      onChange={(newValue) => {
                        if (newValue) {
                          setTimeKeepingHour!(convertToMilliseconds(newValue.format("HH:mm")));
                        }
                      }}
                    />
                    <ButtonPrimary text="Update" onClick={updateTimekeeping} type="submit" classes="w-full" />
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
                </div>
              ) : (
                <div className="text-color707070 flex col-span-3 flex-col">
                  <div className="flex justify-between space-x-2">
                    <div className="text-color3C3C3C">
                      {
                        // Assuming item.followUpDate is in "YYYY-MM-DD" format
                        timeKeeping?.updatedAt ? (
                          (() => {
                            // Split the date string to avoid timezone issues
                            const dateParts = timeKeeping?.updatedAt.split("-");
                            const date = new Date(
                              Date.UTC(
                                parseInt(dateParts[0]),
                                parseInt(dateParts[1]) - 1, // Month is zero-indexed in JavaScript Date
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
                          <span>No Date Set</span>
                        )
                      }
                    </div>
                    <div className="flex space-x-2 items-center">
                      {timeKeeping?.userDetails?.logo && (
                        <Avatar
                          sx={{
                            width: 24,
                            height: 24,
                            "& .MuiAvatar-root": {
                              background: themeColors.SecondaryHoverBtnColor,
                            },
                          }}
                          alt=""
                          src={timeKeeping?.userDetails?.logo?.split(":").slice(1).join(":")}
                        />
                      )}
                      {!timeKeeping?.userDetails?.logo &&
                        timeKeeping?.userDetails?.nachname &&
                        timeKeeping?.userDetails?.vorname && (
                          <div className="flex justify-center items-center w-6 h-6 rounded-full bg-SecondaryHoverBtnColor">
                            <span className={`text-colorD91A32 text-xl font-semibold interFonts`}>
                              {getInitials(
                                ticket?.ownerUserDetails.vorname as string,
                                ticket?.ownerUserDetails.nachname as string
                              )}
                            </span>
                          </div>
                        )}
                      {!timeKeeping?.userDetails?.logo &&
                        !timeKeeping?.userDetails?.nachname &&
                        !timeKeeping?.userDetails?.vorname && (
                          <div className="flex justify-center items-center w-6 h-6 rounded-full bg-SecondaryHoverBtnColor">
                            <Avatar
                              sx={{
                                width: 24,
                                height: 24,
                                "& .MuiAvatar-root": {
                                  background: themeColors.SecondaryHoverBtnColor,
                                },
                              }}
                              alt=""
                              src={timeKeeping?.userDetails?.logo?.split(":").slice(1).join(":")}
                            />
                          </div>
                        )}
                      <div className="whitespace-nowrap overflow-hidden text-ellipsis md:max-w-[45px] 2xl:max-w-[100px]">
                        {timeKeeping?.userId?.email}
                      </div>
                    </div>
                    <div className="flex space-x-2 col-span-3 items-center">
                      <div>{msToHours(timeKeeping?.timeMs).split(" ")[0]}</div>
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
                            setTimeKeepingDescription!(timeKeeping.description);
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
                  <h6 className="font-medium mt-1 border-b pb-3 text-sm">{timeKeeping?.description}</h6>
                </div>
              )}
            </Fragment>
          ))}
        </div>
        {isTimeKeeping && (
          <TimeKeepingForm
            setIsTimeKeeping={setIsTimeKeeping}
            ticket={ticket as ITicket}
            fetchData={fetchTicketTimeKeepings ?? (() => {})}
          />
        )}
        {!isTimeKeeping && editOrDelete.form !== "timekeeping" && editOrDelete.action !== "edit" && (
          <ButtonDashed
            onClick={() => setIsTimeKeeping(true)}
            text="Neuen Eintrag hinzufügen"
            containerClasses={`${timeKeepings!.length && "mt-4"} mx-3`}
          />
        )}
      </Box>
    </>
  );
};

export default TimeKeeping;