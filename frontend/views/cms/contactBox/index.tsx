"use client";

import { useContext } from "react";
import { themeMessages } from "@blueprint/shared/constants";
import {
  ContactBoxProps,
  PageJsonItem,
} from "@blueprint/shared/interfaces/cms/cmsInterface";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import ContactBoxComp from "@blueprint/frontend/components/contactBox/contactBox";
import { CMSContext } from "context/cms.context";
import { deleteFileService, saveFileService } from "services/cms/cmsService";
import DeleteElement from "../deleteElement";

/**
 * ContactBox component for displaying and managing contact information.
 *
 * @param {ContactBoxProps} props - The props object containing item, index, and isEdit.
 * @param {any} [props.item] - The item to be managed or displayed.
 * @param {number | null} [props.index] - The index of the item in the component array.
 * @param {boolean} [props.isEdit=true] - Flag indicating whether the component is in edit mode.
 * @returns {JSX.Element} The rendered ContactBox component.
 */
const ContactBox: React.FC<ContactBoxProps> = ({
  item,
  index,
  isEdit = true,
}) => {
  // Access CMS context for state and dispatch functions
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  // Memoize updated pageJson state
  const update: PageJsonItem[] = CMSState?.pageJson
    ? [...CMSState.pageJson]
    : [];

  /**
   * Handles changes to input fields.
   *
   * @param {string} name - The name of the field to update.
   * @param {React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>} e - The change event triggered by the input.
   */
  const handleChange = (
    name: string,
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    update[index] = {
      ...update[index],
      componentObj: { ...update[index].componentObj, [name]: e.target.value },
    };

    CMSDispatch({
      type: "PAGE_JSON",
      payload: { pageJson: update },
    });
  };

  /**
   * Handles file upload for the component.
   *
   * @param {React.ChangeEvent<HTMLInputElement>} e - The change event triggered by the file input.
   */
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileInput = e.target;
    const file = fileInput.files?.[0];

    if (file && file.size <= 2048 * 2048) {
      // Check if file size is <= 2MB
      const formData = new FormData();
      formData.append("path", "components/contactBox");
      formData.append("filename", `contactBox${Date.now()}`);
      formData.append("file", file);

      const response = await saveFileService(formData);
      const fileName = response?.data?.data;

      if (response?.status === 200) {
        if (update[index]?.file) {
          await deleteFileService({
            data: {
              path: "components/contactBox",
              filename: update[index].file,
            },
          });
        }

        update[index] = {
          ...update[index],
          componentObj: { ...update[index].componentObj, file: fileName },
        };

        CMSDispatch({
          type: "PAGE_JSON",
          payload: { pageJson: update },
        });

        fileInput.value = ""; // Clear the file input value after successful upload
      }
    } else {
      toast.custom(<Toast message={themeMessages.MaxFileSize2MB} />);
      fileInput.value = ""; // Clear the file input value on error
    }
  };

  return (
    <div
      className={`bg-colorF3F3F3 pt-6 px-6 flex flex-col sm:flex-row relative sm:w-full md:w-[50%] lg:w-[50%] gap-1`}
    >
      {isEdit && (
        <div className="flex items-center gap-2 absolute right-1 top-1 z-10">
          <DeleteElement item={item} index={index} className="!pl-0" />
        </div>
      )}
      <ContactBoxComp
        data={{
          contactVorname: item.componentObj?.contactVorname,
          contactBodyTxt: item.componentObj?.contactBodyTxt,
          contactNumber: item.componentObj?.contactNumber,
          contactForm: item.componentObj?.contactForm,
          file: item.componentObj?.file,
        }}
        isEdit={isEdit}
        handleChange={handleChange}
        handleFileUpload={handleFileUpload}
      />
    </div>
  );
};

export default ContactBox;
