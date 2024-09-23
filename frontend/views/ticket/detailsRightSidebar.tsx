
import {DeleteIcon, PencilIcon} from "@blueprint/frontend/components/icons/icons";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { ITicket } from "@shared/interfaces/ticketinterface";
import {Fragment, useState} from "react";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import TimeKeepingForm from "views/ticket/timeKeepingForm";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import ClassificationBox from "views/ticket/classificationBox";
import Box from "views/ticket/box";
import ButtonDashed from "@blueprint/frontend/components/button/buttonDashed";
import AutocompleteInput from "@blueprint/frontend/components/autoComplete/autocomplete";
import TimeInput from "@blueprint/frontend/components/timeInput/timeInput";
import { convertToMilliseconds, msToHours } from "@shared/utils/timeConversion";
import { themeColors } from "constants/colorCodes";
const TicketDetailsRightSidebar = ({ ticket, userAndAnonUsers, users, categories, timeKeepings, isTimeKeeping, setTimeKeeping, fetchData, fetchTicketTimeKeepings, handleAssignTicketOwner, handleCategoryChange, getUsers, updateCreator, updateTicketIdName, setEditOrDelete, editOrDelete, ticketId, setTicketId, timeKeepingDescription, setTimeKeepingDescription, setTimeKeepingHour, updateTimekeeping, open, setOpen, agreeModel, closeModel, deleteId, setDeleteId }) => {
    const [ticketProperties, setTicketProperties] = useState([
        { _id: "ID1", address: "123 Main St" },
        { _id: "ID2", address: "456 Oak Ave" },
        { _id: "ID3", address: "789 Maple Dr" },
        { _id: "ID4", address: "101 Pine Rd" },
        { _id: "ID5", address: "202 Birch Blvd" },
    ]);
    return (
        <div className="lg:min-w-[400px] w-full lg:max-w-[400px]">
            <div className="flex flex-col space-y-3">
                {/* Details content here */}
                <Box style={{ background: themeColors.colorF3F3F3 }} title="Details" />
                <Box>
                    <div className="px-2 flex space-y-3 flex-col">
                        <div className="grid space-x-5 items-center grid-cols-4">
                            <span>Ersteller</span>
                            {editOrDelete.from === "creator" && editOrDelete.action === "edit" ? (
                                <div className="col-span-3">
                                    <AutocompleteInput
                                        disablePortal
                                        fullWidth
                                        freeSolo={false}
                                        label="Search"
                                        options={userAndAnonUsers}
                                        id="search"
                                        onChange={(e, value) => {
                                            updateCreator(value);
                                        }}
                                    />
                                </div>
                            ) : (
                                <div className="flex space-x-1 col-span-3 items-center">
                        <span className="text-color707070">
                          {ticket?.creatorId?.email || ticket?.deviatedCreatorId?.email}
                        </span>
                                    <span className="cursor-pointer">
                          <PencilIcon
                              color={themeColors.colorD91A32}
                              className="w-4 h-4"
                              cursor="pointer"
                              onClick={() => {
                                  setEditOrDelete({ from: "creator", action: "edit" });
                                  // setOpen(true);
                                  // setDeleteId(timeKeeping?._id);
                              }}
                          />
                        </span>
                                </div>
                            )}
                        </div>
                        <div className="grid space-x-5 items-center grid-cols-4">
                            <span>Betreuer</span>
                            {editOrDelete.from === "assignee" && editOrDelete.action === "edit" ? (
                                <div className="col-span-3">
                                    <AutocompleteInput
                                        disablePortal
                                        renderInput={(params) => <TextInput {...params} label="Search" fullWidth />}
                                        fullWidth
                                        freeSolo={false}
                                        label="Search"
                                        options={users || []}
                                        id="search"
                                        onInputChange={(e, value) => {
                                            getUsers(value);
                                        }}
                                        onChange={(e, value) => {
                                            handleAssignTicketOwner(value?.value as string);
                                        }}
                                    />
                                </div>
                            ) : (
                                <div className="flex space-x-1 col-span-3 items-center">
                                    <span className="text-color707070">{ticket?.ownerId?.email}</span>
                                    <span className="cursor-pointer">
                          <PencilIcon
                              color={themeColors.colorD91A32}
                              className="w-4 h-4"
                              cursor="pointer"
                              onClick={() => {
                                  setEditOrDelete({ from: "assignee", action: "edit" });
                                  // setOpen(true);
                                  // setDeleteId(timeKeeping?._id);
                              }}
                          />
                        </span>
                                </div>
                            )}
                        </div>

                        <div className="grid space-x-5 items-center grid-cols-4">
                            <div className="col-span-4">
                                {ticketProperties.map((ticketProperty, index) => (
                                    <div key={ticketProperty._id} className="grid grid-cols-4 space-x-5 items-center">
                                        {/* ID label with its number */}
                                        <span className="col-span-1">
          {`ID${index + 1}`}
        </span>

                                        {/* Editable or static value */}
                                        {editOrDelete.from === `ticketId-${ticketProperty._id}` && editOrDelete.action === "edit" ? (
                                            <div className="col-span-3">
                                                <TextInput
                                                    type="text"
                                                    label="ID"
                                                    name="ID"
                                                    value={ticketProperty._id}
                                                    onChange={(e) => {
                                                        const updatedProperties = [...ticketProperties];
                                                        updatedProperties[index]._id = e.target.value;
                                                        setTicketProperties(updatedProperties);
                                                    }}
                                                />
                                                <div className="mt-2 flex justify-end space-x-2">
                                                    <ButtonSecondary
                                                        type="button"
                                                        classes="text-xs !px-2 !py-1 !h-[24px]"
                                                        text="Cancel"
                                                        onClick={() => setEditOrDelete({from: "", action: ""})}
                                                    />
                                                    <ButtonPrimary
                                                        type="button"
                                                        classes="text-xs !px-2 !py-1 !h-[24px]"
                                                        text="Update"
                                                        onClick={() => updateTicketIdName(ticketProperty._id)}
                                                    />
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="col-span-3 flex items-center space-x-1">
                                                <span className="text-color707070">{ticketProperty._id}</span>
                                                <span className="cursor-pointer">
              <PencilIcon
                  color={themeColors.colorD91A32}
                  className="w-4 h-4"
                  cursor="pointer"
                  onClick={() => {
                      setEditOrDelete({from: `ticketId-${ticketProperty._id}`, action: "edit"});
                  }}
              />
            </span>
                                                <span className="cursor-pointer">
              <DeleteIcon
                  color={themeColors.colorD91A32}
                  className="w-4"
                  cursor="pointer"
                  onClick={() => {
                      setEditOrDelete({from: `ticketId-${ticketProperty._id}`, action: "delete"});
                  }}
              />
            </span>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="grid space-x-5 items-center grid-cols-4">
                            {" "}
                            <span>Kategorien</span>
                            {editOrDelete.from === "category" && editOrDelete.action === "edit" ? (
                                <div className="col-span-3">
                                    <AutocompleteInput
                                        disablePortal
                                        renderInput={(params) => <TextInput {...params} label="Search" fullWidth/>}
                                        options={categories || []}
                                        id="search"
                                        onInputChange={(e, value) => {
                                            setSearch(value);
                                        }}
                                        onChange={(e, value) => {
                                            handleCategoryChange(value?.value as string);
                                        }}
                                        fullWidth
                                        freeSolo={false}
                                        label="Search"
                                    />
                                </div>
                            ) : (
                                <div className="text-color707070 col-span-3 flex flex-col">
                                    <div className="flex space-x-1 items-center">
                                        <div>{ticket?.categoryId?.name || "N/A"}</div>
                                        <span className="cursor-pointer">
                            <PencilIcon
                                color={themeColors.colorD91A32}
                                className="w-4 h-4"
                                cursor="pointer"
                                onClick={() => {
                                    setEditOrDelete({from: "category", action: "edit"});
                                    // setOpen(true);
                                    // setDeleteId(timeKeeping?._id);
                                }}
                            />
                          </span>

                                        <span className="cursor-pointer">
                            <DeleteIcon
                                color={themeColors.colorD91A32}
                                className="w-4"
                                cursor="pointer"
                                onClick={() => {
                                    setEditOrDelete({ from: "category", action: "delete" });
                                    // setOpen(true);
                                    // setDeleteId(timeKeeping?._id);
                                }}
                            />
                          </span>
                                    </div>
                                </div>
                            )}
                        </div>
                        <ClassificationBox ticket={ticket} fetchTicketData={fetchData} />
                    </div>
                </Box>
                {/* Details Content End Here */}
                {/* Time keeping content start here */}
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
                                ) : (
                                    <div className="text-color707070 flex col-span-3 flex-col">
                                        <div className="flex justify-between space-x-2">
                                            <div>{timeKeeping?.userId?.email}</div>
                                            <div className="flex space-x-1 col-span-3 items-center">
                                                <div>{msToHours(timeKeeping?.timeMs).split(" ")[0]}</div>
                                                <span className="cursor-pointer">
                                <PencilIcon
                                    color={themeColors.colorD91A32}
                                    className="w-4 h-4"
                                    cursor="pointer"
                                    onClick={() => {
                                        setEditOrDelete({
                                            from: "timekeeping",
                                            action: "edit",
                                            timeKeepingId: timeKeeping._id,
                                        });
                                        setTimeKeepingDescription(timeKeeping.description);
                                        // setOpen(true);
                                        // setDeleteId(timeKeeping?._id);
                                    }}
                                />
                              </span>
                                                <span className="cursor-pointer">
                                <DeleteIcon
                                    color={themeColors.colorD91A32}
                                    className="w-4"
                                    cursor="pointer"
                                    onClick={() => {
                                        setOpen(true);
                                        setDeleteId(timeKeeping?._id);
                                    }}
                                />
                              </span>
                                            </div>
                                        </div>
                                        <h6 className="font-bold text-sm">{timeKeeping?.description}</h6>
                                    </div>
                                )}
                            </Fragment>
                        ))}
                    </div>
                    {isTimeKeeping ? (
                        <TimeKeepingForm ticket={ticket as ITicket} fetchData={fetchTicketTimeKeepings} />
                    ) : (
                        <ButtonDashed
                            onClick={() => setTimeKeeping(!isTimeKeeping)}
                            text="Neuen Eintrag hinzufügen"
                            containerClasses={`${timeKeepings.length && "mt-4"} mx-3`}
                        />
                    )}
                    {editOrDelete.from === "timekeeping" && editOrDelete.action === "edit" && (
                        <div className="space-y-4">
                            <TextInput
                                label="Description"
                                multiline
                                rows={3}
                                fullWidth
                                value={timeKeepingDescription}
                                onChange={(e) => setTimeKeepingDescription(e.target.value)}
                            />
                            <TimeInput
                                label="24 hours"
                                ampm={false}
                                // value={timeKeepingHour}  // assuming timeKeepingHour is a Dayjs object
                                onChange={(newValue) => {
                                    if (newValue) {
                                        setTimeKeepingHour(convertToMilliseconds(newValue.format("HH:mm")));
                                    }
                                }}
                            />
                            <ButtonPrimary text="Update" onClick={updateTimekeeping} type="submit" classes="w-full" />
                            <ButtonSecondary
                                text="Cancel"
                                onClick={() => setEditOrDelete({ from: "", action: "", timeKeepingId: "" })}
                                type="submit"
                                classes="w-full"
                            />
                        </div>
                    )}
                </Box>
            </div>
        </div>
    );
};

export default TicketDetailsRightSidebar;
