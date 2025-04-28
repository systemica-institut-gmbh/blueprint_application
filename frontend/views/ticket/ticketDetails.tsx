"use client";

import React, { useContext, useEffect, useState } from "react";
import { Avatar } from "@mui/material";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import Box from "./box";
import { FollowUp } from "./followUp";
import DeleteConfirmation from "./deleteConfirmation";
import ClassificationBox from "./classificationBox";
import OutsideClickHandler from "@blueprint/frontend/components/outsideClickHandler/outsideClickHandler";
import CustomizedAutocomplete from "@blueprint/frontend/components/customAutoComplete/customAutoComplete";
import {
  DeleteIcon,
  PencilIcon,
} from "@blueprint/frontend/components/icons/icons";
import {
  getTicketIdProperties,
  updateTicketIdProperty,
  deleteTicketIdProperty,
} from "@blueprint/frontend/services/ticket/ticketService";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import AutocompleteInput from "@blueprint/frontend/components/autoComplete/autocomplete";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import {
  ITicket,
  TicketDetailsRightSidebarProps,
  TicketProperty,
} from "@blueprint/shared/interfaces/ticket/ticketInterface";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import { AuthContext } from "context/auth.context";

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
  const router = useRouter();
  const [creatorSearchValue, setCreatorSearchValue] = useState("");
  const [assingeeSearchValue, setAssigneeSeachValue] = useState("");
  const [deletePropertyId, setDeletePropertyId] = useState("");
  const [deletePropertyIndex, setDeletePropertyIndex] = useState(0);
  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: null, roleData: null }, // Initialize roleData with null
  };
  const [ticketProperties, setTicketProperties] = useState<TicketProperty[]>(
    []
  );

  let updatedValue = "";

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
        errorResponseApiHandler(error as AxiosError, router);
      }
    };
    fetchTicketIds();
  }, []);

  function omitCreatorId(ticket: ITicket) {
    const { creatorId, ...rest } = ticket;
    return rest;
  }
  const getInitials = (vorname: string, nachname: string): string => {
    return vorname && nachname
      ? (vorname?.charAt(0).toUpperCase() || "") +
          (nachname.charAt(0).toUpperCase() || "")
      : "";
  };
  const handleUpdateTicket = async (
    ticketId: string,
    index: number,
    updatedValue: string
  ) => {
    if (!ticketId || !updatedValue) return;
    let response;
    try {
      response = await updateTicketIdProperty(
        ticketId,
        `idField${index + 1}`,
        updatedValue
      );
      if (response?.status === 200) {
        if (fetchData) await fetchData();
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
      toast.custom(<Toast message={response?.data?.message} />);
    } finally {
      if (setEditOrDelete) setEditOrDelete({ from: "", action: "" });
    }
  };
  const handleDeleteTicket = async () => {
    if (!deletePropertyId) return;
    try {
      if (ticket) {
        const response = await deleteTicketIdProperty(
          ticket?._id,
          `idField${deletePropertyIndex + 1}`
        );
        if (response?.status === 200) {
          if (fetchData) await fetchData();
        }
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    } finally {
      if (closeModel) {
        closeModel(); // Close the modal if defined
      }
    }
  };

  return (
    <>
      <Box style={{ background: themeColors.colorF3F3F3 }} title="Details" />
      <Box>
        <div className="px-2 flex space-y-3 flex-col">
          <div className="grid space-x-5 items-center grid-cols-4 gap-24">
            <span>Ersteller</span>
            <div className="relative col-span-3">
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
                      <span
                        className={`text-colorD91A32 text-[10px] font-semibold interFonts`}
                      >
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
                <span
                  className="whitespace-nowrap overflow-hidden text-ellipsis max-w-[70%] text-color707070"
                  onClick={() => {
                    setCreatorSearchValue("");
                    setEditOrDelete!({ from: "creator", action: "edit" });
                  }}
                >
                  {typeof ticket?.creatorId === "object" &&
                  "email" in ticket.creatorId
                    ? ticket.creatorId.email
                    : typeof ticket?.deviatedCreatorId === "object" &&
                        "email" in ticket.deviatedCreatorId
                      ? ticket.deviatedCreatorId.email
                      : ""}
                </span>
                <span className="cursor-pointer">
                  <PencilIcon
                    color={themeColors.colorD91A32}
                    className="w-[14px] h-[14px]"
                    cursor="pointer"
                    onClick={() => {
                      setCreatorSearchValue("");
                      setEditOrDelete!({ from: "creator", action: "edit" });
                    }}
                  />
                </span>
              </div>
              {editOrDelete.from === "creator" &&
                editOrDelete.action === "edit" && (
                  <div className="absolute left-[1rem] w-full z-10">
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
                              ? (userAndAnonUsers ?? [])
                              : [
                                  {
                                    label: AuthState.userData?.email || "",
                                    value: AuthState.userData?._id || "",
                                    userDetails: {
                                      nachname:
                                        AuthState.userData?.nachname || "",
                                      vorname:
                                        AuthState.userData?.vorname || "",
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
                            updateCreator!({
                              value: value?.value,
                              ticketId: ticketId,
                            });
                          }}
                        />
                      </div>
                    </OutsideClickHandler>
                  </div>
                )}
            </div>
          </div>
          <div className="grid space-x-5 items-center grid-cols-4 gap-24">
            <span>Betreuer</span>
            <div className="relative col-span-3">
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
                    <div className="flex justify-center items-center p-1 rounded-full bg-SecondaryHoverBtnColor">
                      <span
                        className={`text-colorD91A32 text-xs font-semibold interFonts`}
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
                  !ticket?.ownerUserDetails?.vorname &&
                  (typeof ticket?.ownerId === "object" &&
                  "email" in ticket.ownerId
                    ? ticket.ownerId.email
                    : "") && (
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
                <span
                  className="whitespace-nowrap overflow-hidden text-ellipsis max-w-[70%] text-color707070"
                  onClick={() => {
                    setAssigneeSeachValue("");
                    setEditOrDelete!({ from: "assignee", action: "edit" });
                  }}
                >
                  {typeof ticket?.ownerId === "object" &&
                  "email" in ticket.ownerId
                    ? ticket.ownerId.email
                    : "N/A"}
                </span>
                <span className="cursor-pointer">
                  <PencilIcon
                    color={themeColors.colorD91A32}
                    className="w-[14px] h-[14px]"
                    cursor="pointer"
                    onClick={() => {
                      setAssigneeSeachValue("");
                      setEditOrDelete!({ from: "assignee", action: "edit" });
                    }}
                  />
                </span>
              </div>
              {editOrDelete.from === "assignee" &&
                editOrDelete.action === "edit" && (
                  <div className="absolute left-[1rem] w-full z-10">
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
                              ? (users ?? [])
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
                                  {
                                    label: "Ticket entziehen",
                                    value: "null",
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
                )}
            </div>
          </div>
          {ticket && fetchData && setEditOrDelete && (
            <FollowUp
              ticket={ticket}
              fetchData={fetchData}
              editOrDelete={editOrDelete}
              setEditOrDelete={setEditOrDelete}
            />
          )}
          <div className="grid space-x-5 items-center grid-cols-4 gap-24">
            <div className="col-span-4">
              {ticketProperties.map((ticketProperty, index) => (
                <div
                  key={ticketProperty._id}
                  className="grid grid-cols-4 space-x-5 items-start gap-24"
                >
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
                          name="ID"
                          onChange={(e) => {
                            updatedValue = e.target.value;
                          }}
                        />
                      ) : (
                        <AutocompleteInput
                          label=""
                          disablePortal
                          renderInput={(params) => (
                            <TextInput {...params} label="Search" fullWidth />
                          )}
                          options={
                            (Array.isArray(ticketProperty.value)
                              ? ticketProperty.value
                              : []
                            ).every((item) => typeof item === "string")
                              ? (ticketProperty.value as string[]) // Ensure all elements are strings
                              : (ticketProperty.value as {
                                  label: string;
                                  value: string | boolean;
                                }[]) // Ensure all elements match IOptions
                          }
                          id="search"
                          onInputChange={(e, value) => {
                            // setSearch1(value);
                          }}
                          onChange={(e, value) => {
                            updatedValue = value;
                          }}
                        />
                      )}

                      <div className="mt-2 flex justify-end space-x-2">
                        <ButtonSecondary
                          type="button"
                          classes="text-xs !px-2 !py-1 !h-[24px]"
                          text="Cancel"
                          onClick={() =>
                            setEditOrDelete!({ from: "", action: "" })
                          }
                        />
                        <ButtonPrimary
                          type="button"
                          classes="text-xs !px-2 !py-1 !h-[24px]"
                          text="Update"
                          onClick={() =>
                            handleUpdateTicket(
                              ticketId || "",
                              index,
                              updatedValue
                            )
                          }
                        />
                      </div>
                    </div>
                  ) : deletePropertyId === ticketProperty._id.toString() &&
                    open ? (
                    <div className="col-span-3 pl-5">
                      {agreeModel && closeModel && (
                        <DeleteConfirmation
                          agreeModel={handleDeleteTicket}
                          closeModel={closeModel}
                          label=""
                        />
                      )}
                    </div>
                  ) : (
                    <div className="col-span-3 flex items-center space-x-2 pl-5">
                      <span
                        className="whitespace-nowrap overflow-hidden text-ellipsis max-w-[70%] text-color707070"
                        onClick={() => {
                          setEditOrDelete!({
                            from: `ticketId-${ticketProperty._id}`,
                            action: "edit",
                          });
                        }}
                      >
                        {ticket?.[`idField${index + 1}`] || "N/A"}
                      </span>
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
                            setDeletePropertyId(
                              ticketProperty?._id?.toString()
                            );
                            setDeletePropertyIndex(index);
                          }}
                        />
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <ClassificationBox
            ticket={ticket ? omitCreatorId(ticket) : null}
            fetchTicketData={fetchData ?? (() => {})}
          />
        </div>
      </Box>
    </>
  );
};

export default TicketDetails;
