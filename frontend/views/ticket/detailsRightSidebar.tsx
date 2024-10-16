import {
  DeleteIcon,
  PencilIcon,
} from "@blueprint/frontend/components/icons/icons";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { ITicket } from "@shared/interfaces/ticketInterface";
import { Fragment, useContext, useState } from "react";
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
import { deleteCategory } from "services/ticket/ticketService";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { AxiosError } from "axios";
import { Dispatch, SetStateAction } from "react";
import { TimeKeeping } from "@shared/interfaces/ticketInterface";
import CustomizedAutocomplete from "@blueprint/frontend/components/customAutoComplete/customAutoComplete";
import { AuthContext } from "context/auth.context";
import OutsideClickHandler from "components/outsideClickHandler/outsideClickHandler";
import { Avatar } from "@mui/material";
import { getTicketIdProperties } from "services/ticket/ticketService";
import { useEffect } from "react";
interface TicketDetailsRightSidebarProps {
  ticket: ITicket | null;
  userAndAnonUsers: {
    label: string;
    value: string;
    userDetails: {
      vorname: string;
      nachname: string;
      logo: string;
    };
  }[];
  users: {
    label: string;
    value: string;
    userDetails: {
      vorname: string;
      nachname: string;
      logo: string;
    };
  }[];
  categories: { label: string; value: string }[];
  timeKeepings: TimeKeeping[];
  isTimeKeeping: boolean;
  setIsTimeKeeping: any;
  fetchData: () => Promise<void>;
  fetchTicketTimeKeepings: () => Promise<void>;
  handleAssignTicketOwner: (ownerId: string) => Promise<void>;
  handleCategoryChange: (categoryId: string) => Promise<void>;
  getUsers: (search: string) => Promise<void>;
  updateCreator: ({
    value,
    ticketId,
  }: {
    value: string | null;
    ticketId?: string;
  }) => Promise<void>;
  updateTicketIdName: () => Promise<void>;
  setEditOrDelete: Dispatch<
    SetStateAction<{
      from: string;
      timeKeepingId?: string | undefined;
      action: string;
    }>
  >; // Replace `any` with actual type if possible
  editOrDelete: any; // Replace `any` with actual type if possible
  ticketId: string;
  setTicketId: Dispatch<SetStateAction<string>>;
  timeKeepingDescription: string;
  setTimeKeepingDescription: Dispatch<SetStateAction<string>>;
  setTimeKeepingHour: Dispatch<SetStateAction<number | null>>;
  updateTimekeeping: () => Promise<void>;
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  agreeModel: () => Promise<void>;
  closeModel: () => void;
  deleteId: string | null;
  setDeleteId: Dispatch<SetStateAction<string | null>>;
}
const TicketDetailsRightSidebar: React.FC<TicketDetailsRightSidebarProps> = ({
  ticket,
  userAndAnonUsers,
  users,
  categories,
  timeKeepings,
  isTimeKeeping,
  setIsTimeKeeping,
  fetchData,
  fetchTicketTimeKeepings,
  handleAssignTicketOwner,
  handleCategoryChange,
  getUsers,
  updateCreator,
  updateTicketIdName,
  setEditOrDelete,
  editOrDelete,
  ticketId,
  setTicketId,
  timeKeepingDescription,
  setTimeKeepingDescription,
  setTimeKeepingHour,
  updateTimekeeping,
  open,
  setOpen,
  agreeModel,
  closeModel,
  deleteId,
  setDeleteId,
}) => {
  interface TicketProperty {
    _id: string;
    value: any;  // Replace `any` with the correct type if known
    readOnly: boolean;  // Assuming this is a boolean, you can adjust the type
  }
  
  const [ticketProperties, setTicketProperties] = useState<TicketProperty[]>([]);
  
  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: null, roleData: null }, // Initialize roleData with null
  };

  const [creatorSearchValue, setCreatorSearchValue] = useState("");
  const [assingeeSearchValue, setAssigneeSeachValue] = useState("");

  const [deleteCategoryModalOpen, setDeleteCategoryModalOpen] = useState(false);
  const [deletePropertyId, setDeletePropertyId] = useState("");
  const getInitials = (vorname: string, nachname: string): string => {
    return vorname && nachname
      ? (vorname?.charAt(0).toUpperCase() || "") +
          (nachname.charAt(0).toUpperCase() || "")
      : "";
  };
  useEffect(() => {
    const fetchTicketIds = async () => {
      try {
        const response = await getTicketIdProperties();
  
        const responseData = response?.data?.data;
  
        // Get all keys in the response data
        const keys = Object.keys(responseData);
  
        // Map the response serially into ticketProperties
        const mappedProperties = keys.slice(0, 5).map((key, index) => ({
          _id: key, // Use IDs like ID1, ID2, etc.
          value: responseData[key]?.value || "N/A", // Use the value from the response
          readOnly: responseData[key]?.readOnly || false, // Optionally include readOnly
        }));
  
        // Set the state
        setTicketProperties(mappedProperties);
      } catch (error) {
        errorResponseApiHandler(error as AxiosError);
      }
    };
  
    fetchTicketIds();
  }, []);
  
  return (
    <div className="2xl:w-[30%] xl:w-[35%] w-full">
      <div className="flex flex-col space-y-3">
        {/* Details content here */}
        <Box style={{ background: themeColors.colorF3F3F3 }} title="Details" />
        <Box>
          <div className="px-2 flex space-y-3 flex-col">
            <div className="grid space-x-5 items-center grid-cols-4">
              <span>Ersteller</span>
              {editOrDelete.from === "creator" &&
              editOrDelete.action === "edit" ? (
                <div className="col-span-3">
                  <OutsideClickHandler
                    onOutsideClick={() => {
                      setAssigneeSeachValue("");
                      setEditOrDelete({ from: "", action: "" });
                    }}
                  >
                    <div className="relative">
                      <CustomizedAutocomplete
                        options={
                          creatorSearchValue
                            ? userAndAnonUsers
                            : [
                                {
                                  label: AuthState.userData?.email,
                                  value: AuthState.userData?._id,
                                  userDetails: {
                                    nachname: AuthState.userData?.nachname,
                                    vorname: AuthState.userData?.vorname,
                                    logo: AuthState.userData?.logo,
                                  },
                                },
                              ]
                        }
                        onInputChange={(e, value) => {
                          getUsers(value);
                          setCreatorSearchValue(value);
                        }}
                        searchData={setCreatorSearchValue}
                        onChange={(e, value: any) => {
                          // updateCreator(value?.value, ticket?._id as string);
                          updateCreator({
                            value: value?.value,
                            ticketId: ticketId,
                          });
                        }}
                      />
                    </div>
                  </OutsideClickHandler>
                </div>
              ) : (
                <div className="flex space-x-2 col-span-3 items-center pl-5">
                  {ticket?.creatorUserDetails?.logo && (
                    <Avatar
                      sx={{
                        width: 24,
                        height: 24,
                        "& .MuiAvatar-root": {
                          background: themeColors.SecondaryHoverBtnColor,
                        },
                      }}
                      alt=""
                      src={ticket?.creatorUserDetails?.logo
                        ?.split(":")
                        .slice(1)
                        .join(":")}
                    />
                  )}
                  {!ticket?.creatorUserDetails?.logo &&
                    ticket?.creatorUserDetails?.nachname &&
                    ticket?.creatorUserDetails?.vorname && (
                      <div className="flex justify-center items-center w-6 h-6 rounded-full bg-SecondaryHoverBtnColor">
                        <span className={`text-colorD91A32 text-[10px] font-semibold interFonts`}>
                          {getInitials(
                            ticket?.creatorUserDetails.vorname as string,
                            ticket?.creatorUserDetails.nachname as string
                          )}
                        </span>
                      </div>
                    )}
                  {!ticket?.creatorUserDetails?.logo &&
                    !ticket?.creatorUserDetails?.nachname &&
                    !ticket?.creatorUserDetails?.vorname && (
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
                          src={ticket?.creatorUserDetails?.logo
                            ?.split(":")
                            .slice(1)
                            .join(":")}
                        />
                      </div>
                    )}
                  <span className="whitespace-nowrap overflow-hidden text-ellipsis max-w-[70%] text-color707070">
                    {ticket?.creatorId?.email ||
                      ticket?.deviatedCreatorId?.email}
                  </span>
                  <span className="cursor-pointer">
                    <PencilIcon
                      color={themeColors.colorD91A32}
                      className="w-[14px] h-[14px]"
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
              {editOrDelete.from === "assignee" &&
              editOrDelete.action === "edit" ? (
                <div className="col-span-3">
                  <OutsideClickHandler
                    onOutsideClick={() => {
                      setAssigneeSeachValue("");
                      setEditOrDelete({ from: "", action: "" });
                    }}
                  >
                    <div className="relative">
                      <CustomizedAutocomplete
                        options={
                          assingeeSearchValue
                            ? users
                            : [
                                {
                                  label: AuthState.userData?.email,
                                  value: AuthState.userData?._id,
                                  userDetails: {
                                    nachname: AuthState.userData?.nachname,
                                    vorname: AuthState.userData?.vorname,
                                    logo: AuthState.userData?.logo,
                                  },
                                },
                              ]
                        }
                        onInputChange={(e, value) => {
                          getUsers(value);
                          setAssigneeSeachValue(value);
                        }}
                        searchData={setAssigneeSeachValue}
                        onChange={(e, value) => {
                          handleAssignTicketOwner(value?.value as string);
                        }}
                      />
                    </div>
                  </OutsideClickHandler>
                </div>
              ) : (
                <div className="flex space-x-2 col-span-3 items-center pl-5">
                  {ticket?.ownerUserDetails?.logo && (
                    <Avatar
                      sx={{
                        width: 24,
                        height: 24,
                        "& .MuiAvatar-root": {
                          background: themeColors.SecondaryHoverBtnColor,
                        },
                      }}
                      alt=""
                      src={ticket?.ownerUserDetails?.logo
                        ?.split(":")
                        .slice(1)
                        .join(":")}
                    />
                  )}
                  {!ticket?.ownerUserDetails?.logo &&
                    ticket?.ownerUserDetails?.nachname &&
                    ticket?.ownerUserDetails?.vorname && (
                      <div className="flex justify-center items-center w-6 h-6 rounded-full bg-SecondaryHoverBtnColor">
                        <span
                          className={`text-colorD91A32 text-xl font-semibold interFonts`}
                        >
                          {getInitials(
                            ticket?.ownerUserDetails.vorname as string,
                            ticket?.ownerUserDetails.nachname as string
                          )}
                        </span>
                      </div>
                    )}
                  {!ticket?.ownerUserDetails?.logo &&
                    !ticket?.ownerUserDetails?.nachname &&
                    !ticket?.ownerUserDetails?.vorname && (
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
                          src={ticket?.ownerUserDetails?.logo
                            ?.split(":")
                            .slice(1)
                            .join(":")}
                        />
                      </div>
                    )}
                  <span className="whitespace-nowrap overflow-hidden text-ellipsis max-w-[70%] text-color707070">
                    {ticket?.ownerId?.email}
                  </span>
                  <span className="cursor-pointer">
                    <PencilIcon
                      color={themeColors.colorD91A32}
                      className="w-[14px] h-[14px]"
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
      <span className="col-span-1">{ticketProperty._id}</span>

      {/* Editable or static value */}
      {editOrDelete.from === `ticketId-${ticketProperty._id}` &&
      editOrDelete.action === "edit" ? (
        <div className="col-span-3">
          {/* Check if the field is editable or not */}
          {ticketProperty.readOnly ? (
            <TextInput
              type="text"
              label="ID"
              name="ID"
              value={ticketProperties[index]?.value || "N/A"}
              onChange={(e) => {
                const updatedProperties = [...ticketProperties];
                updatedProperties[index]._id = e.target.value;
                setTicketProperties(updatedProperties);
              }}
            />
          ) : (
            <AutocompleteInput
              label=""
              disablePortal
              renderInput={(params) => <TextInput {...params} label="Search" fullWidth />}
              options={ticketProperty.value || []}
              id="search"
              onInputChange={(e, value) => {
                //setSearch1(value);
              }}
              onChange={(e, value) => {
                const updatedProperties = [...ticketProperties];
                updatedProperties[index].value = value?.value || "";
                setTicketProperties(updatedProperties);
              }}
            />
          )}

          {/* Delete Confirmation Modal */}
          {deletePropertyId === ticketProperty._id.toString() && open && (
            <div className="border-b pb-2 my-2">
              <div className="interFonts text-color0E0E0E text-sm font-bold mb-1">
                Are you sure?
              </div>
              <div className="interFonts text-color707070 text-xs font-normal">
                Are you sure you want to delete this ID?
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
          )}

          <div className="mt-2 flex justify-end space-x-2">
            <ButtonSecondary
              type="button"
              classes="text-xs !px-2 !py-1 !h-[24px]"
              text="Cancel"
              onClick={() => setEditOrDelete({ from: "", action: "" })}
            />
            <ButtonPrimary
              type="button"
              classes="text-xs !px-2 !py-1 !h-[24px]"
              text="Update"
              onClick={() => updateTicketIdName()}
            />
          </div>
        </div>
      ) : (
        <div className="col-span-3 flex items-center space-x-2 pl-5">
          <span className="text-color707070">N/A</span>
          <span className="cursor-pointer">
            <PencilIcon
              color={themeColors.colorD91A32}
              className="w-[14px] h-[14px]"
              cursor="pointer"
              onClick={() => {
                setEditOrDelete({
                  from: `ticketId-${ticketProperty._id}`,
                  action: "edit",
                });
              }}
            />
          </span>
          <span className="cursor-pointer">
            <DeleteIcon
              color={themeColors.colorD91A32}
              className="w-[14px]"
              cursor="pointer"
              onClick={() => {
                setOpen(true);
                setDeletePropertyId(ticketProperty._id?.toString());  // Convert to string if necessary
              }}
            />
          </span>
        </div>
      )}
    </div>
  ))}


</div>

            </div>
            <ClassificationBox ticket={ticket} fetchTicketData={fetchData} />
          </div>
        </Box>
        {/* Details Content End Here */}
        {/* Time keeping content start here */}
        <Box
          style={{ background: themeColors.colorF3F3F3 }}
          title="Bearbeitungshistorie"
        />
        <Box>
          <div className="flex space-y-3 flex-col">
            {timeKeepings?.map((timeKeeping) => (
              <Fragment key={timeKeeping?._id}>
                {deleteId === timeKeeping?._id && open ? (
                  <div className="border-b pb-2 my-2">
                    <div
                      className={`interFonts text-color0E0E0E text-sm font-bold mb-1`}
                    >
                      Are you sure?
                    </div>
                    <div
                      className={`interFonts text-color707070 text-xs font-normal`}
                    >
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
                        onChange={(e) =>
                          setTimeKeepingDescription(e.target.value)
                        }
                      />
                      <TimeInput
                        label="24 hours"
                        ampm={false}
                        onChange={(newValue) => {
                          if (newValue) {
                            setTimeKeepingHour(
                              convertToMilliseconds(newValue.format("HH:mm"))
                            );
                          }
                        }}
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
                          setEditOrDelete({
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
                              const dateParts =
                                timeKeeping?.updatedAt.split("-");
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
                            src={timeKeeping?.userDetails?.logo
                              ?.split(":")
                              .slice(1)
                              .join(":")}
                          />
                        )}
                        {!timeKeeping?.userDetails?.logo &&
                          timeKeeping?.userDetails?.nachname &&
                          timeKeeping?.userDetails?.vorname && (
                            <div className="flex justify-center items-center w-6 h-6 rounded-full bg-SecondaryHoverBtnColor">
                              <span
                                className={`text-colorD91A32 text-xl font-semibold interFonts`}
                              >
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
                                    background:
                                      themeColors.SecondaryHoverBtnColor,
                                  },
                                }}
                                alt=""
                                src={timeKeeping?.userDetails?.logo
                                  ?.split(":")
                                  .slice(1)
                                  .join(":")}
                              />
                            </div>
                          )}
                        <div className="whitespace-nowrap overflow-hidden text-ellipsis md:max-w-[45px] 2xl:max-w-[100px]">
                          {timeKeeping?.userId?.email}
                        </div>
                      </div>
                      <div className="flex space-x-2 col-span-3 items-center">
                        <div>
                          {msToHours(timeKeeping?.timeMs).split(" ")[0]}
                        </div>
                        <span className="cursor-pointer">
                          <PencilIcon
                            color={themeColors.colorD91A32}
                            className="w-[14px] h-[14px]"
                            cursor="pointer"
                            onClick={() => {
                              setEditOrDelete({
                                from: "timekeeping",
                                action: "edit",
                                timeKeepingId: timeKeeping._id,
                              });
                              setTimeKeepingDescription(
                                timeKeeping.description
                              );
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
                              setOpen(true);
                              setDeleteId(timeKeeping?._id);
                            }}
                          />
                        </span>
                      </div>
                    </div>
                    <h6 className="font-medium mt-1 border-b pb-3 text-sm">
                      {timeKeeping?.description}
                    </h6>
                  </div>
                )}
              </Fragment>
            ))}
          </div>
          {isTimeKeeping && (
            <TimeKeepingForm
              setIsTimeKeeping={setIsTimeKeeping}
              ticket={ticket as ITicket}
              fetchData={fetchTicketTimeKeepings}
            />
          )}
          {!isTimeKeeping &&
            editOrDelete.form !== "timekeeping" &&
            editOrDelete.action !== "edit" && (
              <ButtonDashed
                onClick={() => setIsTimeKeeping(true)}
                text="Neuen Eintrag hinzufügen"
                containerClasses={`${timeKeepings.length && "mt-4"} mx-3`}
              />
            )}
        </Box>
      </div>
    </div>
  );
};

export default TicketDetailsRightSidebar;
