"use client";

import React, {
  Dispatch,
  SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import CustomDropdown from "./customDropdown";
import {
  getTickets,
  mergeTickets,
} from "@blueprint/frontend/services/ticket/ticketService";
import OutsideClickHandler from "@blueprint/frontend/components/outsideClickHandler/outsideClickHandler";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import ModelDialogue from "@blueprint/frontend/components/modelDialogue/modelDialogue";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { ITicket } from "@blueprint/shared/interfaces/ticket/ticketInterface";
import CustomizedAutocomplete from "@blueprint/frontend/components/customAutoComplete/customAutoComplete";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { AuthContext } from "context/auth.context";

const MergeModal = ({
  open,
  ticket,
  setShowMergeOption,
  refreshData,
}: {
  open: boolean;
  ticket: any;
  setShowMergeOption: Dispatch<SetStateAction<boolean>>;
  refreshData: {
    messages: any;
    timekeepings: any;
  };
}) => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [tickets, setTickets] = useState<ITicket[]>([]);
  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: null, roleData: null }, // Initialize roleData with null
  };
  const [openTicketSelect, setOpenTicketSelect] = useState(false);
  const [ticketData, setTicketData] = useState<{
    label: string;
    value: string;
  }>({ label: "", value: "" });
  const [error, setError] = useState("");

  const fetchData = useCallback(
    async (pagenum: number = 1) => {
      try {
        const _id = AuthState?.userData?._id;
        if (!_id) return;
        const response = await getTickets(
          pagenum,
          process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
          searchQuery,
          "",
          "",
          [""],
          [""],
          [""],
          false
        );
        const responseData = response?.data?.data?.list;
        setTickets(responseData);
      } catch (error) {
        errorResponseApiHandler(error as AxiosError, router);
      }
    },
    [AuthState?.userData?._id, searchQuery]
  );

  const handlePersonSelect = () => {
    setOpenTicketSelect((prev) => !prev);
  };

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleOutsideClick = () => {
    setOpenTicketSelect(false);
    setSearchQuery("");
  };

  const handleSubmit = async () => {
    if (!ticketData.value) {
      setError("Please Select a Ticket");
      return;
    }
    try {
      const response = await mergeTickets(ticketData.value, ticket._id);
      if (response?.status === 200) {
        const responseData = response.data;
        toast.custom(<Toast message={responseData?.message} />);
        setTicketData({ label: "", value: "" });
        onClose();
        refreshData.messages();
        refreshData.timekeepings();
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    }
  };

  const onClose = () => {
    setShowMergeOption(false);
    setError("");
  };
  return (
    <ModelDialogue
      open={open}
      title=""
      onClose={onClose}
      showCloseIcon
      sx={{
        position: "absolute" as "absolute",
        width: ["100%", "90%"],
        minHeight: "12rem", // Ensure small content still takes up a minimum space
        maxHeight: "90vh", // Prevent the modal from overflowing the viewport height
        maxWidth: "46rem",
        p: [2, 4],
        opacity: open ? "100%" : "0%",
        transition: "all 0.5s ease-in-out",
        overflow: "visible", // Allow content like dropdowns to overflow
      }}
    >
      <div className="flex flex-col gap-6">
        <div className="flex flex-col space-y-4">
          <div>
            <span className="text-xl text-color3C3C3C font-bold">
              Merge From
            </span>
            <h3 className="text-color707070 mt-1 ">{ticket?.ticketId}</h3>
          </div>
          <div>
            <span className="text-xl text-color3C3C3C font-bold">Merge To</span>
            <h3 className="text-color0E0E0E mt-1 font-bold">
              <div className="w-full">
                <div className="relative">
                  {!openTicketSelect && (
                    <CustomDropdown
                      rotate={openTicketSelect ? "rotate-180" : "rotate-0"}
                      isJustifyBetween
                      onClick={handlePersonSelect}
                      label={ticketData?.label.split(" ")[0] || "Tickets"}
                    />
                  )}
                  {openTicketSelect && (
                    <OutsideClickHandler onOutsideClick={handleOutsideClick}>
                      {/* Ensure dropdown doesn't trigger an internal scroll */}
                      <div className="absolute font-normal top-[107%] left-0 w-full z-100 bg-white">
                        <CustomizedAutocomplete
                          options={
                            searchQuery
                              ? tickets?.map((ticket: ITicket) => ({
                                  label: `${ticket?.ticketId} || ${ticket.title}`,
                                  value: ticket._id,
                                }))
                              : [
                                  {
                                    label: `${ticket?.ticketId} || ${ticket.title}`,
                                    value: ticket._id,
                                  },
                                ]
                          }
                          onChange={(e, value: any) => {
                            setTicketData(value);
                            setOpenTicketSelect(false);
                            setSearchQuery("");
                            setError("");
                          }}
                          onInputChange={(e, value: any) => {
                            setSearchQuery(value);
                          }}
                          searchData={setSearchQuery}
                        />
                      </div>
                    </OutsideClickHandler>
                  )}
                  {error && (
                    <div className="text-sm font-thin mt-2 text-colorD91A32">
                      {error}
                    </div>
                  )}
                </div>
              </div>
            </h3>
          </div>
        </div>

        <div className="flex justify-end">
          <ButtonPrimary
            key={0}
            type="button"
            text={"Bestaigen"}
            onClick={handleSubmit}
            classes="w-28"
          />
        </div>
      </div>
    </ModelDialogue>
  );
};
export default MergeModal;
