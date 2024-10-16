import { ITicket, TicketDetailsRightSidebarProps, TicketProperty } from "@shared/interfaces/ticketInterface";
import React, { useContext, useEffect, useState } from "react";
import Box from "./box";
import { themeColors } from "constants/colorCodes";
import OutsideClickHandler from "components/outsideClickHandler/outsideClickHandler";
import CustomizedAutocomplete from "@blueprint/frontend/components/customAutoComplete/customAutoComplete";
import { AuthContext } from "context/auth.context";
import { Avatar } from "@mui/material";
import { DeleteIcon, PencilIcon } from "@blueprint/frontend/components/icons/icons";
import { getTicketIdProperties } from "services/ticket/ticketService";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { AxiosError } from "axios";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import AutocompleteInput from "@blueprint/frontend/components/autoComplete/autocomplete";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import ClassificationBox from "./classificationBox";

const TicketDetails: React.FC<Partial<TicketDetailsRightSidebarProps>> = ({
  editOrDelete,
  setEditOrDelete,
  userAndAnonUsers,
  getUsers,
  updateCreator,
  ticketId,
  ticket,
  handleAssignTicketOwner,
  closeModel,
  agreeModel,
  open,
  updateTicketIdName,
  setOpen,
  users,
  fetchData,
}) => {
  const [creatorSearchValue, setCreatorSearchValue] = useState("");
  const [assingeeSearchValue, setAssigneeSeachValue] = useState("");
  const [deletePropertyId, setDeletePropertyId] = useState("");
  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: null, roleData: null }, // Initialize roleData with null
  };
  const getInitials = (vorname: string, nachname: string): string => {
    return vorname && nachname
      ? (vorname?.charAt(0).toUpperCase() || "") + (nachname.charAt(0).toUpperCase() || "")
      : "";
  };
  const [ticketProperties, setTicketProperties] = useState<TicketProperty[]>([]);

  useEffect(() => {
    const fetchTicketIds = async () => {
      try {
        const response = await getTicketIdProperties();
        const responseData = response?.data?.data;
        const keys = Object.keys(responseData);
        const mappedProperties = keys.slice(0, 5).map((key, index) => ({
          _id: key, // Use IDs like ID1, ID2, etc.
          value: responseData[key]?.value || "N/A", // Use the value from the response
          readOnly: responseData[key]?.readOnly || false, // Optionally include readOnly
        }));
        setTicketProperties(mappedProperties);
      } catch (error) {
        errorResponseApiHandler(error as AxiosError);
      }
    };
    fetchTicketIds();
  }, []);

  function omitCreatorId(ticket: ITicket) {
    const { creatorId, ...rest } = ticket;
    return rest;
  }
  return (
    <>
      <Box style={{ background: themeColors.colorF3F3F3 }} title="Details" />
      <Box>
        <div className="px-2 flex space-y-3 flex-col">
          <div className="grid space-x-5 items-center grid-cols-4">
            <span>Ersteller</span>
            {editOrDelete.from === "creator" && editOrDelete.action === "edit" ? (
              <div className="col-span-3">
                <OutsideClickHandler
                  onOutsideClick={() => {
                    setAssigneeSeachValue("");
                    setEditOrDelete!({ from: "", action: "" });
                  }}
                >
                  <div className="relative">
                    <CustomizedAutocomplete
                      options={
                        creatorSearchValue
                          ? userAndAnonUsers ?? []
                          : [
                              {
                                label: AuthState.userData?.email || "",
                                value: AuthState.userData?._id || "",
                                userDetails: {
                                  nachname: AuthState.userData?.nachname || "",
                                  vorname: AuthState.userData?.vorname || "",
                                  logo: AuthState.userData?.logo || "",
                                },
                              },
                            ]
                      }
                      onInputChange={(e, value) => {
                        getUsers!(value);
                        setCreatorSearchValue(value);
                      }}
                      searchData={setCreatorSearchValue}
                      onChange={(e, value: any) => {
                        // updateCreator(value?.value, ticket?._id as string);
                        updateCreator!({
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
                    src={ticket?.creatorUserDetails?.logo?.split(":").slice(1).join(":")}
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
                        src={ticket?.creatorUserDetails?.logo?.split(":").slice(1).join(":")}
                      />
                    </div>
                  )}
                <span className="whitespace-nowrap overflow-hidden text-ellipsis max-w-[70%] text-color707070">
                  {ticket?.creatorId?.email || ticket?.deviatedCreatorId?.email}
                </span>
                <span className="cursor-pointer">
                  <PencilIcon
                    color={themeColors.colorD91A32}
                    className="w-[14px] h-[14px]"
                    cursor="pointer"
                    onClick={() => {
                      setEditOrDelete!({ from: "creator", action: "edit" });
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
                <OutsideClickHandler
                  onOutsideClick={() => {
                    setAssigneeSeachValue("");
                    setEditOrDelete!({ from: "", action: "" });
                  }}
                >
                  <div className="relative">
                    <CustomizedAutocomplete
                      options={
                        assingeeSearchValue
                          ? users ?? []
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
                        getUsers!(value);
                        setAssigneeSeachValue(value);
                      }}
                      searchData={setAssigneeSeachValue}
                      onChange={(e, value) => {
                        handleAssignTicketOwner!(value?.value as string);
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
                    src={ticket?.ownerUserDetails?.logo?.split(":").slice(1).join(":")}
                  />
                )}
                {!ticket?.ownerUserDetails?.logo &&
                  ticket?.ownerUserDetails?.nachname &&
                  ticket?.ownerUserDetails?.vorname && (
                    <div className="flex justify-center items-center w-6 h-6 rounded-full bg-SecondaryHoverBtnColor">
                      <span className={`text-colorD91A32 text-xl font-semibold interFonts`}>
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
                        src={ticket?.ownerUserDetails?.logo?.split(":").slice(1).join(":")}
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
                      setEditOrDelete!({ from: "assignee", action: "edit" });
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
                  {editOrDelete.from === `ticketId-${ticketProperty._id}` && editOrDelete.action === "edit" ? (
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
                          <div className="interFonts text-color0E0E0E text-sm font-bold mb-1">Are you sure?</div>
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
                          onClick={() => setEditOrDelete!({ from: "", action: "" })}
                        />
                        <ButtonPrimary
                          type="button"
                          classes="text-xs !px-2 !py-1 !h-[24px]"
                          text="Update"
                          onClick={() => updateTicketIdName!()}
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
                            setEditOrDelete!({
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
                            setOpen!(true);
                            setDeletePropertyId(ticketProperty._id?.toString()); // Convert to string if necessary
                          }}
                        />
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <ClassificationBox ticket={ticket ? omitCreatorId(ticket) : null} fetchTicketData={fetchData ?? (() => {})} />
        </div>
      </Box>
    </>
  );
};

export default TicketDetails;
