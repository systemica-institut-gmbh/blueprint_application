import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import DropdownMultiSelect from "@blueprint/frontend/components/dropdown/dropdownMulti";
import ModelDialogue from "@blueprint/frontend/components/modelDialogue/modelDialogue";
import { themeColors } from "constants/colorCodes";
import React, {Dispatch, SetStateAction, useCallback, useContext, useEffect, useState} from "react";
import {errorResponseApiHandler} from "@blueprint/frontend/utils/errorResponseApiHandler";
import {AxiosError} from "axios";
import { AuthContext } from "context/auth.context";
import { getTickets, mergeTickets } from "services/ticket/ticketService";
import { ITicket } from "@shared/interfaces/ticketinterface";
import CustomDropdown from "./CustomDropdown";
import OutsideClickHandler from "components/outsideClickHandler/outsideClickHandler";
import CustomizedAutocomplete from "@blueprint/frontend/components/customAutoComplete/customAutoComplete";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";

const MergeModal = ({
  open,
  ticket,
  setShowMergeOption,
}: {
  open: boolean;
  ticket: any;
  setShowMergeOption: Dispatch<SetStateAction<boolean>>;
}) => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [tickets, setTickets] = useState<ITicket[]>([]);
  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: null, roleData: null }, // Initialize roleData with null
  };
  const [openTicketSelect, setOpenTicketSelect] = useState(false);
  const [ticketData, setTicketData] = useState<{ label: string; value: string }>({ label: "", value: "" });
  const [error, setError] = useState("");

  console.log({ ticketData });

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
        errorResponseApiHandler(error as AxiosError);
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
      const response = await mergeTickets(ticketData.value, ticket._id,);
      if (response?.status === 200) {
        const responseData = response.data;
        // Display a toast message with the server's response message
        toast.custom(<Toast message={responseData?.message} />);
        setTicketData({ label: "", value: "" });
        onClose()
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    }
  };

  const onClose = () => {
    setShowMergeOption(false)
    setError("")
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
        height: ["100vh", "60%"],
        maxWidth: "46rem",
        p: [2, 4],
        opacity: open ? "100%" : "0%",
        transition: "all 0.5s ease-in-out",
        ".MuiTypography-root": {
          height: "100%",
        },
      }}
    >
      <div className={`max-h-[42rem] h-full transition-all justify-between flex flex-col gap-6`}>
        <div className="flex flex-col space-y-4">
          <div>
            <span className="text-xl text-color3C3C3C font-bold">Merge From</span>
            <h3 className="text-color707070 mt-1 ">{ticket?.ticketId}</h3>
          </div>
          <div>
            <span className="text-xl text-color3C3C3C font-bold">Merge To</span>
            <h3 className="text-color0E0E0E mt-1 font-bold">
              <div className="w-full">
                <div className="h-fit relative">
                  {!openTicketSelect && (
                    <CustomDropdown
                      isJustifyBetween
                      onClick={handlePersonSelect}
                      label={ticketData?.label.split(" ")[0] || "Personen"}
                    />
                  )}
                  {openTicketSelect && (
                    <OutsideClickHandler onOutsideClick={handleOutsideClick}>
                      <div className="absolute font-normal top-[107%] left-0 w-full z-10 bg-white">
                        <CustomizedAutocomplete
                          options={
                            searchQuery
                              ? tickets?.map((ticket: ITicket) => ({
                                  label: `${ticket?.ticketId} || ${ticket.title}`,
                                  value: ticket._id,
                                }))
                              : [{ label: `${ticket?.ticketId} || ${ticket.title}`, value: ticket._id }]
                          }
                          onChange={(e, value: any) => {
                            // setSearchQueryPerson(value?.label);
                            // const deletedPrevioiusData = filterOptions.filter(
                            //   (item) => !userAndAnonUsers?.some((d: { label: string }) => d.label === item)
                            // );
                            // setFilterOptions([...deletedPrevioiusData, value?.label]);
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
                  {error && <div className="text-sm font-thin mt-2 text-colorD91A32">{error}</div>}
                </div>
              </div>
            </h3>
          </div>
        </div>
        <div className="flex justify-end">
          <ButtonPrimary key={0} type="button" text={"Confirm"} onClick={handleSubmit} classes="w-28" />
        </div>
      </div>
    </ModelDialogue>
  );
};

export default MergeModal;
