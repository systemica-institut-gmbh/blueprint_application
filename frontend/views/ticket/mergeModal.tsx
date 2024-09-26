import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import DropdownMultiSelect from "@blueprint/frontend/components/dropdown/dropdownMulti";
import ModelDialogue from "@blueprint/frontend/components/modelDialogue/modelDialogue";
import { themeColors } from "constants/colorCodes";
import React, { useState } from "react";

const MergeModal = ({ open, ticket, onClose }: { open: boolean; ticket: any; onClose: () =>void; }) => {
  const [filter, setFilter] = useState<string[]>([]);
  return (
    <ModelDialogue
      open={open}
      title=""
      onClose={onClose}
      showCloseIcon
      sx={{
        position: "absolute" as "absolute",
        width: ["100%", "90%"],
        height: ["100vh", "auto"],
        maxWidth: "46rem",
        p: [2, 4],
        opacity: open ? "100%" : "0%",
        transition: "all 0.5s ease-in-out",
      }}
    >
      <div className={`max-h-[42rem] transition-all flex flex-col gap-6`}>
        <div className="flex flex-col space-y-4">
          <div>
            <span className="text-sm text-color707070 font-semibold">Merge From</span>
            <h3 className="text-color0E0E0E mt-1 font-bold">{ticket?.ticketId}</h3>
          </div>
          <div>
            <span className="text-sm text-color707070 font-semibold">Merge To</span>
            <h3 className="text-color0E0E0E mt-1 font-bold">
              <DropdownMultiSelect
                secondaryDropdownMulti
                secondaryDropdownMultiProps={{
                  backgroundColor: "rgba(217, 26, 50, 0.1)",
                  textColor: themeColors.colorD91A32,
                }}
                label="All Tickets"
                value={filter || ""}
                onChange={(e) => {
                  const { value } = e.target;
                  setFilter(typeof value === "string" ? value.split(",") : value);
                }}
                options={[
                  { value: "open", label: "open" },
                  {
                    value: "in_progress",
                    label: "in_progress",
                  },
                  { value: "follow_up", label: "follow_up" },
                  { value: "archived", label: "archived" },
                  {
                    value: "closed",
                    label: "closed",
                  },
                ]}
              />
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
