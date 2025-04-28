"use client";

import React from "react";
import Avatar from "@mui/material/Avatar";
import {
  ITicket,
  TableColumn,
  TicketTablePersonProps,
} from "@blueprint/shared/interfaces/ticket/ticketInterface";
import CustomAutoComplete from "@blueprint/frontend/components/customAutoComplete/customAutoComplete";
import Popover from "@blueprint/frontend/components/popover/popover";

export const getExtraColumns = ({
  edit,
  setEdit,
  handleClick,
  getInitials,
  creatorRef,
  anchor,
  searchCreator,
  userAndAnonUsers,
  handleAssignTicketOwner,
  setSearchAssignee,
  setAssigneeAnchor,
  searchAssignee,
  users,
  assigneeRef,
  assigneeAnchor,
  assigneeOpen,
  themeColors,
  AuthState,
  open,
  updateCreator,
  setSearchCreator,
  setAnchor,
  handleAssigneeClick,
}: TicketTablePersonProps): TableColumn[] => [
  {
    header: "Ersteller",
    key: "creatorId.email || deviatedCreatorId.email",
    sortable: true,
    sortOrder: "ascending",
    thClassName: "!px-2",
    tdClassName: "!px-2",
    render: (item: ITicket) => (
      <div
        onMouseEnter={
          AuthState?.roleData?.roleType !== 3
            ? () =>
                setEdit({
                  ...edit,
                  hoverEditCreator: true,
                  id: item?._id,
                  hoverEditAssignee: false,
                })
            : undefined
        }
        onMouseLeave={
          AuthState?.roleData?.roleType !== 3
            ? () =>
                setEdit({
                  ...edit,
                  hoverEditCreator: false,
                  id: "",
                  hoverEditAssignee: false,
                })
            : undefined
        }
        className="cursor-pointer relative items-center"
        onClick={(e) => {
          if (edit.isEdit?.editForId === item._id) {
            e.stopPropagation();
          }
        }}
      >
        <span className="pt-4 col-span-5">
          <div className="pr-8">
            <span
              onClick={(e) => {
                e.stopPropagation();
                handleClick(e);
              }}
              className="relative"
            >
              <div
                className="w-fit flex gap-2 items-center"
                onClick={(e) => {
                  e.stopPropagation();
                  handleClick(e);
                  // router.push(`/app/tickets/${item?._id}`);
                }}
              >
                {item?.creatorUserDetails?.logo && (
                  <Avatar
                    sx={{
                      width: 28,
                      height: 28,
                      "& .MuiAvatar-root": {
                        background: themeColors.SecondaryHoverBtnColor,
                      },
                    }}
                    alt=""
                    src={item?.creatorUserDetails?.logo
                      ?.split(":")
                      .slice(1)
                      .join(":")}
                  />
                )}
                {!item?.creatorUserDetails?.logo &&
                  item?.creatorUserDetails?.nachname &&
                  item?.creatorUserDetails?.vorname && (
                    <div className="flex justify-center items-center w-7 h-7 rounded-full bg-SecondaryHoverBtnColor">
                      <span
                        className={`text-colorD91A32 text-[10px] font-semibold interFonts`}
                      >
                        {getInitials(
                          item?.creatorUserDetails.vorname as string,
                          item?.creatorUserDetails.nachname as string
                        )}
                      </span>
                    </div>
                  )}
                {!item?.creatorUserDetails?.logo &&
                  !item?.creatorUserDetails?.nachname &&
                  !item?.creatorUserDetails?.vorname && (
                    <div className="flex justify-center items-center w-7 h-7 rounded-full bg-SecondaryHoverBtnColor">
                      <Avatar
                        sx={{
                          width: 28,
                          height: 28,
                          "& .MuiAvatar-root": {
                            background: themeColors.SecondaryHoverBtnColor,
                          },
                        }}
                        alt=""
                        src={item?.creatorUserDetails?.logo
                          ?.split(":")
                          .slice(1)
                          .join(":")}
                      />
                    </div>
                  )}
                <div
                  className="whitespace-nowrap overflow-hidden text-ellipsis max-w-[5ch]"
                  onClick={(e) => {
                    setEdit({
                      ...edit,
                      isEdit: { editFor: "creator", editForId: item._id },
                    });
                  }}
                >
                  {typeof item?.creatorId === "object" &&
                  "email" in item.creatorId
                    ? item.creatorId.email
                    : typeof item?.deviatedCreatorId === "object" &&
                        "email" in item.deviatedCreatorId
                      ? item.deviatedCreatorId.email
                      : "N/A"}
                </div>
              </div>
              {edit.hoverEditCreator &&
                item._id === edit.id &&
                edit.id !== edit?.isEdit?.editForId && (
                  <span
                    className={`absolute top-[50%] translate-y-[-50%] right-[-12px]`}
                    onClick={(e) => {
                      setEdit({
                        ...edit,
                        isEdit: { editFor: "creator", editForId: item._id },
                      });
                    }}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M5.25 11.8129H2.625C2.50897 11.8129 2.39769 11.7668 2.31564 11.6848C2.23359 11.6027 2.1875 11.4915 2.1875 11.3754V8.93164C2.1875 8.87419 2.19882 8.8173 2.2208 8.76422C2.24279 8.71114 2.27502 8.66291 2.31564 8.62228L8.87814 2.05978C8.96019 1.97773 9.07147 1.93164 9.1875 1.93164C9.30353 1.93164 9.41481 1.97773 9.49686 2.05978L11.9406 4.50356C12.0227 4.58561 12.0688 4.69689 12.0688 4.81292C12.0688 4.92895 12.0227 5.04023 11.9406 5.12228L5.25 11.8129Z"
                        stroke="#2B86FC"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M7.4375 3.5L10.5 6.5625"
                        stroke="#2B86FC"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M11.813 11.813H5.25048L2.21582 8.77832"
                        stroke="#2B86FC"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                )}
              <Popover placement="bottom-start" anchor={anchor} open={open}>
                <div
                  ref={creatorRef as React.RefObject<HTMLDivElement>}
                  onClick={(e) => e.stopPropagation()}
                  className="w-[350px]"
                >
                  <CustomAutoComplete
                    options={
                      searchCreator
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
                    onChange={(e, value: any) => {
                      updateCreator(value);
                      setSearchCreator("");
                      setAnchor(null);
                    }}
                    onInputChange={(e, value: any) => {
                      setSearchCreator(value);
                    }}
                    searchData={setSearchCreator}
                  />
                </div>
              </Popover>
            </span>
          </div>
        </span>
      </div>
    ),
  },
  {
    header: "Betreuer",
    key: "ownerId.email",
    sortable: true,
    sortOrder: "ascending",
    thClassName: "!px-2",
    tdClassName: "!px-2",
    render: (item: ITicket) => (
      <div
        onMouseEnter={
          AuthState?.roleData?.roleType !== 3
            ? () =>
                setEdit({
                  ...edit,
                  itemId:
                    typeof item?.ownerId === "object" && "_id" in item.ownerId
                      ? item.ownerId._id
                      : "",
                  hoverEditCreator: false,
                  id: item?._id,
                  hoverEditAssignee: true,
                })
            : undefined
        }
        onMouseLeave={
          AuthState?.roleData?.roleType !== 3
            ? () =>
                setEdit({
                  ...edit,
                  itemId: "",
                  hoverEditCreator: false,
                  id: "",
                  hoverEditAssignee: false,
                })
            : undefined
        }
        className="cursor-pointer items-center"
        onClick={(e) => {
          if (edit.isEdit?.editForId === item._id) {
            e.stopPropagation();
          } else {
            e.stopPropagation();
            handleAssigneeClick(e);
          }
        }}
      >
        <span className="pt-4 col-span-5">
          <div className="pr-8">
            <span
              onClick={(e) => {
                e.stopPropagation();
                handleAssigneeClick(e);
              }}
              className="relative"
            >
              <div
                className="w-fit flex gap-2 items-center"
                onClick={(e) => {
                  e.stopPropagation();
                  handleAssigneeClick(e);
                }}
              >
                {item?.ownerUserDetails?.logo && (
                  <Avatar
                    sx={{
                      width: 28,
                      height: 28,
                      "& .MuiAvatar-root": {
                        background: themeColors.SecondaryHoverBtnColor,
                      },
                    }}
                    alt=""
                    src={item?.ownerUserDetails?.logo
                      ?.split(":")
                      .slice(1)
                      .join(":")}
                  />
                )}
                {!item?.ownerUserDetails?.logo &&
                  item?.ownerUserDetails?.nachname &&
                  item?.ownerUserDetails?.vorname && (
                    <div className="flex justify-center items-center w-7 h-7 rounded-full bg-SecondaryHoverBtnColor">
                      <span
                        className={`text-colorD91A32 text-[10px] font-semibold interFonts`}
                      >
                        {getInitials(
                          item?.ownerUserDetails.vorname as string,
                          item?.ownerUserDetails.nachname as string
                        )}
                      </span>
                    </div>
                  )}
                {!item?.ownerUserDetails?.logo &&
                  !item?.ownerUserDetails?.nachname &&
                  !item?.ownerUserDetails?.vorname && (
                    <div className="flex justify-center items-center w-7 h-7 rounded-full bg-SecondaryHoverBtnColor">
                      <Avatar
                        sx={{
                          width: 28,
                          height: 28,
                          "& .MuiAvatar-root": {
                            background: themeColors.SecondaryHoverBtnColor,
                          },
                        }}
                        alt=""
                        src={item?.ownerUserDetails?.logo
                          ?.split(":")
                          .slice(1)
                          .join(":")}
                      />
                    </div>
                  )}
                <div
                  className="whitespace-nowrap overflow-hidden text-ellipsis max-w-[5ch] pr-2"
                  onClick={(e) => {
                    setEdit({
                      ...edit,
                      isEdit: { editFor: "assignee", editForId: item?._id },
                    });
                  }}
                >
                  {typeof item?.ownerId === "object" && "email" in item.ownerId
                    ? item.ownerId.email
                    : ""}
                </div>
              </div>
              {edit.hoverEditAssignee &&
                item?._id === edit.id &&
                edit.id !== edit.isEdit.editForId && (
                  <span
                    className={`absolute top-[50%] translate-y-[-50%] right-[-12px]`}
                    onClick={(e) => {
                      setEdit({
                        ...edit,
                        isEdit: { editFor: "assignee", editForId: item?._id },
                      });
                    }}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M5.25 11.8129H2.625C2.50897 11.8129 2.39769 11.7668 2.31564 11.6848C2.23359 11.6027 2.1875 11.4915 2.1875 11.3754V8.93164C2.1875 8.87419 2.19882 8.8173 2.2208 8.76422C2.24279 8.71114 2.27502 8.66291 2.31564 8.62228L8.87814 2.05978C8.96019 1.97773 9.07147 1.93164 9.1875 1.93164C9.30353 1.93164 9.41481 1.97773 9.49686 2.05978L11.9406 4.50356C12.0227 4.58561 12.0688 4.69689 12.0688 4.81292C12.0688 4.92895 12.0227 5.04023 11.9406 5.12228L5.25 11.8129Z"
                        stroke="#2B86FC"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M7.4375 3.5L10.5 6.5625"
                        stroke="#2B86FC"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M11.813 11.813H5.25048L2.21582 8.77832"
                        stroke="#2B86FC"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                )}

              <Popover
                placement="bottom-start"
                anchor={assigneeAnchor}
                open={assigneeOpen}
              >
                <div
                  ref={assigneeRef as React.RefObject<HTMLDivElement>}
                  onClick={(e) => e.stopPropagation()}
                  className="w-[350px]"
                >
                  <CustomAutoComplete
                    options={
                      searchAssignee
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
                            {
                              label: "Ticket entziehen",
                              value: "null",
                            },
                          ]
                    }
                    onInputChange={(e, value: any) => {
                      setSearchAssignee(value);
                    }}
                    onChange={(e, value: any) => {
                      handleAssignTicketOwner(value?.value);
                      setSearchAssignee("");
                      setAssigneeAnchor(null);
                    }}
                    searchData={setSearchAssignee}
                  />
                </div>
              </Popover>
            </span>
          </div>
        </span>
      </div>
    ),
  },
];
