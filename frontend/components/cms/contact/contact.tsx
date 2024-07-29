import { ContactProps, PageJsonItem } from "@main/shared/interfaces/cmsInterface";
import { CMSContext } from "context/cms.context";
import React, { useContext, useMemo } from "react";
import { themeColors } from "constants/colorCodes";
import { SettingsIcon } from "@blueprint/frontend/components/icons/icons";
import ContactModel from "./contactModel";
import DeleteElement from "views/cms/deleteElement";
import { ContactForm } from "./contactForm";

const Contact: React.FC<ContactProps> = ({ item = null, index = null, isEdit = true, closeModel }) => {
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };
  const update: PageJsonItem[] = useMemo(() => (CMSState?.pageJson ? [...CMSState.pageJson] : []), [CMSState?.pageJson]);

  return (
    <>
      <div className={`relative xs:w-full sm:w-full md:w-full lg:w-[50%] pt-${isEdit ? "8" : 0}`}>
        {item && isEdit && (
          <div className="flex items-center gap-2 absolute right-0 top-0 ">
            <SettingsIcon
              color={index !== null && index !== undefined && update[index]?.componentObj?.email ? themeColors?.color3C3C3C : themeColors.colorD91A32}
              className="cursor-pointer"
              onClick={() => {
                CMSDispatch({
                  type: "ELEMENT_MODEL",
                  payload: {
                    elementModelOpen: true,
                    elementModelContent: <ContactModel closeModel={closeModel} />,
                    clickedEleIndex: index !== null ? index : null,
                    tempElement: {},
                  },
                });
              }}
            />
            <DeleteElement item={item} index={index} itemIndex={index} padding={0} />
          </div>
        )}
        <ContactForm />
      </div>
    </>
  );
};

export default Contact;
