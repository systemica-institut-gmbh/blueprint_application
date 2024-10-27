import { Avatar } from '@mui/material';
import React, { Fragment } from 'react';
import { themeColors } from "constants/colorCodes";
import { ITicket, TicketDetailsRightSidebarProps } from '@shared/interfaces/ticketInterface';
import ButtonSecondary from '@blueprint/frontend/components/button/buttonSecondary';
import ButtonPrimary from '@blueprint/frontend/components/button/buttonPrimary';
import TextInput from '@blueprint/frontend/components/textInput/textInput';
import { DeleteIcon, PencilIcon } from "@blueprint/frontend/components/icons/icons";
import TimeKeepingForm from './timeKeepingForm';
import ButtonDashed from '@blueprint/frontend/components/button/buttonDashed';
import Box from './box';
import DeleteConfirmation from './DeleteConfirmation';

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
        {/* <div className="flex space-y-3 flex-col">
          {timeKeepings?.map((timeKeeping) => (
            <Fragment key={timeKeeping?._id}>
              {deleteId === timeKeeping?._id && open && agreeModel && closeModel ? (
              <DeleteConfirmation agreeModel={agreeModel} closeModel={closeModel} label=""/>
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
                      <TextInput
                      label="Zeiterfassung(hh:mm)"
                       value={timekeepingHour}
                      fullWidth
                      onChange={(e) => setTimeKeepingHour && setTimeKeepingHour(((e.target.value)))}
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
                        timeKeeping?.updatedAt ? (
                          (() => {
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
                      <div>{timeKeeping?.timeMs}</div>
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
                            setTimeKeepingHour!(timeKeeping?.timeMs)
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
                  <h6 className="font-medium mt-1 pb-3 text-sm">{timeKeeping?.description}</h6>
                </div>
              )}
            </Fragment>
          ))}
        </div> */}
        <div className="space-y-3 flex flex-col">
  {timeKeepings?.map((timeKeeping) => (
    <Fragment key={timeKeeping?._id}>
      {deleteId === timeKeeping?._id && open && agreeModel && closeModel ? (
        <DeleteConfirmation agreeModel={agreeModel} closeModel={closeModel} label="" />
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
            onChange={(e) => setTimeKeepingDescription && setTimeKeepingDescription(e.target.value)}
          />
          <TextInput
            label="Zeiterfassung(hh:mm)"
            value={timekeepingHour}
            fullWidth
            onChange={(e) => setTimeKeepingHour && setTimeKeepingHour(((e.target.value)))}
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
      ) : (
        // <div className="border p-4 space-y-2">
        //   <div className="flex justify-between items-center">
        //     <div className="text-color3C3C3C">Bearbeiter</div>
        //     <div className="flex items-center space-x-2">
        //       {timeKeeping?.userDetails?.logo ? (
        //         <Avatar
        //           sx={{ width: 24, height: 24 }}
        //           alt=""
        //           src={timeKeeping?.userDetails?.logo?.split(":").slice(1).join(":")}
        //         />
        //       ) : (
        //         <div className="flex items-center justify-center w-6 h-6 rounded-full bg-SecondaryHoverBtnColor">
        //           <span className="text-colorD91A32 text-xl font-semibold">
        //             {getInitials(timeKeeping?.userDetails?.vorname, timeKeeping?.userDetails?.nachname)}
        //           </span>
        //         </div>
        //       )}
        //       <div className="text-ellipsis whitespace-nowrap overflow-hidden max-w-[6ch] text-color707070">{timeKeeping?.userId?.email}</div>
        //       <span className="cursor-pointer">
        //         <PencilIcon
        //           color={themeColors.colorD91A32}
        //           className="w-[14px] h-[14px]"
        //           cursor="pointer"
        //           onClick={() => {
        //             setEditOrDelete!({
        //               from: "timekeeping",
        //               action: "edit",
        //               timeKeepingId: timeKeeping._id,
        //             });
        //             setTimeKeepingDescription!(timeKeeping.description);
        //             setTimeKeepingHour!(timeKeeping?.timeMs);
        //             setIsTimeKeeping(false);
        //           }}
        //         />
        //       </span>
        //       <span className="cursor-pointer">
        //         <DeleteIcon
        //           color={themeColors.colorD91A32}
        //           className="w-[14px]"
        //           cursor="pointer"
        //           onClick={() => {
        //             setOpen!(true);
        //             setDeleteId!(timeKeeping?._id);
        //           }}
        //         />
        //       </span>
        //     </div>
        //   </div>
        //   <div className="flex justify-between items-center">
        //     <div className="text-color3C3C3C">Datum</div>
        //     <div className='text-color707070'>
        //       {timeKeeping?.updatedAt ? (
        //         (() => {
        //           const dateParts = timeKeeping?.updatedAt.split("-");
        //           const date = new Date(
        //             Date.UTC(
        //               parseInt(dateParts[0]),
        //               parseInt(dateParts[1]) - 1,
        //               parseInt(dateParts[2])
        //             )
        //           );
        //           return new Intl.DateTimeFormat("de-DE", {
        //             day: "2-digit",
        //             month: "2-digit",
        //             year: "numeric",
        //           }).format(date);
        //         })()
        //       ) : (
        //         <span className='text-color707070'>No Date Set</span>
        //       )}
        //     </div>
        //   </div>
        //   <div className="flex justify-between items-center">
        //     <div className="text-color3C3C3C">Dauer</div>
        //     <div className='text-color707070'>{timeKeeping?.timeMs}</div>
        //   </div>
        //   <div className="flex justify-between items-center">
        //     <div className="text-color3C3C3C">Kurzbeschrieb</div>
        //     <div className='text-color707070'>{timeKeeping?.description}</div>
        //   </div>
        // </div>
        <div className="border p-4 space-y-2">
  <div className="grid grid-cols-[35%_65%] items-center gap-8">
    <div className="text-color3C3C3C">Bearbeiter</div>
    <div className="flex items-center space-x-2">
      {timeKeeping?.userDetails?.logo ? (
        <Avatar
          sx={{ width: 24, height: 24 }}
          alt=""
          src={timeKeeping?.userDetails?.logo?.split(":").slice(1).join(":")}
        />
      ) : (
        <div className="flex items-center justify-center w-6 h-6 rounded-full bg-SecondaryHoverBtnColor">
          <span className="text-colorD91A32 text-xl font-semibold">
            {getInitials(timeKeeping?.userDetails?.vorname, timeKeeping?.userDetails?.nachname)}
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
            setTimeKeepingDescription!(timeKeeping.description);
            setTimeKeepingHour!(timeKeeping?.timeMs);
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
      {timeKeeping?.updatedAt ? (
        (() => {
          const dateParts = timeKeeping?.updatedAt.split("-");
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
        <span className="text-color707070">No Date Set</span>
      )}
    </div>
  </div>

  <div className="grid grid-cols-[35%_65%] items-center gap-8">
    <div className="text-color3C3C3C">Dauer</div>
    <div className="text-color707070">{timeKeeping?.timeMs}</div>
  </div>

  <div className="grid grid-cols-[35%_65%] items-center gap-8">
    <div className="text-color3C3C3C">Kurzbeschrieb</div>
    <div className="text-color707070">{timeKeeping?.description}</div>
  </div>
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
      </Box>
      {!isTimeKeeping && editOrDelete.form !== "timekeeping" && editOrDelete.action !== "edit" && (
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