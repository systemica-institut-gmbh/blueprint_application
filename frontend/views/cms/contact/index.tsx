"use client";

import React, { useContext, useMemo } from "react";
import ContactModel from "./contactModel";
import {
  ContactProps,
  PageJsonItem,
} from "@blueprint/shared/interfaces/cms/cmsInterface";
import { ContactForm } from "@blueprint/frontend/components/contactForm/contactForm";
import { SettingsIcon } from "@blueprint/frontend/components/icons/icons";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import { CMSContext } from "context/cms.context";
import DeleteElement from "../deleteElement";

/**
 * Contact component for displaying and managing contact information.
 *
 * @param {ContactProps} props - The props object containing item, index, isEdit, and closeModel.
 * @param {any} [props.item=null] - The item to be managed or displayed.
 * @param {number | null} [props.index=null] - The index of the item in the component array.
 * @param {boolean} [props.isEdit=true] - Flag indicating whether the component is in edit mode.
 * @param {() => void} [props.closeModel] - Function to close the contact model.
 * @returns {JSX.Element} The rendered Contact component.
 */
const Contact: React.FC<ContactProps> = ({
  item = null,
  index = null,
  isEdit = true,
  closeModel,
}) => {
  // Access CMS context for state and dispatch functions
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  // Memoize updated pageJson state
  const update: PageJsonItem[] = useMemo(
    () => (CMSState?.pageJson ? [...CMSState.pageJson] : []),
    [CMSState?.pageJson]
  );

  return (
    <>
      <div
        className={`relative xs:w-full sm:w-full md:w-full lg:w-[50%] pt-${isEdit ? "8" : 0}`}
      >
        {/* Render settings icon and delete element button if in edit mode */}
        {item && isEdit && (
          <div className="flex items-center gap-2 absolute right-0 top-0">
            <SettingsIcon
              color={
                index !== null &&
                index !== undefined &&
                update[index]?.componentObj?.email
                  ? themeColors?.color3C3C3C
                  : themeColors.colorD91A32
              }
              className="cursor-pointer"
              onClick={() => {
                CMSDispatch({
                  type: "ELEMENT_MODEL",
                  payload: {
                    elementModelOpen: true,
                    elementModelContent: (
                      <ContactModel closeModel={closeModel} />
                    ),
                    clickedEleIndex: index !== null ? index : null,
                    tempElement: {},
                  },
                });
              }}
            />
            <DeleteElement
              item={item}
              index={index}
              itemIndex={index}
              className="!pl-0"
            />
          </div>
        )}
        {/* Render ContactForm component */}
        <ContactForm toEmail={item?.componentObj?.email || ""} />
      </div>
    </>
  );
};

export default Contact;
