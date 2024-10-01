import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import DropdownMultiSelect from "@blueprint/frontend/components/dropdown/dropdownMulti";
import ModelDialogue from "@blueprint/frontend/components/modelDialogue/modelDialogue";
import { themeColors } from "constants/colorCodes";
import React, {useCallback, useContext, useEffect, useState} from "react";
import {errorResponseApiHandler} from "@blueprint/frontend/utils/errorResponseApiHandler";
import {AxiosError} from "axios";
import { AuthContext } from "context/auth.context";
import { getTickets } from "services/ticket/ticketService";
import { ITicket } from "@shared/interfaces/ticketinterface";
import CustomDropdown from "./CustomDropdown";
import OutsideClickHandler from "components/outsideClickHandler/outsideClickHandler";
import CustomizedAutocomplete from "@blueprint/frontend/components/customAutoComplete/customAutoComplete";

const MergeModal = ({ open, ticket, onClose }: { open: boolean; ticket: any; onClose: () =>void; }) => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [tickets, setTickets] = useState<ITicket[]>([]);
  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: null, roleData: null }, // Initialize roleData with null
  };
  const [openPersonSelect, setOpenPersonSelect] = useState(false);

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
      [
        AuthState?.userData?._id,
        searchQuery,
      ]
    );

      const handlePersonSelect = () => {
        setOpenPersonSelect((prev) => !prev);
      };

      useEffect(() => {
        fetchData();
      }, [fetchData]);

        const handleOutsideClick = () => {
          setOpenPersonSelect(false);
          setSearchQuery("");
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
            <span className="text-sm text-color707070 font-semibold">Merge From</span>
            <h3 className="text-color0E0E0E mt-1 font-bold">{ticket?.ticketId}</h3>
          </div>
          <div>
            <span className="text-sm text-color707070 font-semibold">Merge To</span>
            <h3 className="text-color0E0E0E mt-1 font-bold">
              <div className="w-full">
                <div className="h-fit relative">
                  <CustomDropdown isJustifyBetween onClick={handlePersonSelect} label="Personen" />
                  {openPersonSelect && (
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
                            setOpenPersonSelect(false);
                            setSearchQuery("");
                          }}
                          onInputChange={(e, value: any) => {
                            setSearchQuery(value);
                          }}
                        />
                      </div>
                    </OutsideClickHandler>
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
            text={"Confirm"}
            // onClick={() => onCookieAcceptance(button.id)}
            classes="w-28"
          />
        </div>
      </div>
    </ModelDialogue>
  );
};

export default MergeModal;
