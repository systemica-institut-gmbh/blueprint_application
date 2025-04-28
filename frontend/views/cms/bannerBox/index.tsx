"use client";

import { useCallback, useContext, useMemo } from "react";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import ButtonDashed from "@blueprint/frontend/components/button/buttonDashed";
import BannerBoxComp from "@blueprint/frontend/components/bannerBox/bannerBox";
import {
  BannerBoxProps,
  PageJsonItem,
} from "@blueprint/shared/interfaces/cms/cmsInterface";
import { themeMessages } from "@blueprint/shared/constants";
import { CMSContext } from "context/cms.context";
import DeleteElement from "../deleteElement";
import { deleteFileService, saveFileService } from "services/cms/cmsService";

/**
 * BannerBox component for displaying and managing a list of banner components.
 *
 * @param {BannerBoxProps} props - The props object containing item, index, isEdit, and addElement.
 * @returns {JSX.Element} The rendered BannerBox component.
 */
const BannerBox: React.FC<BannerBoxProps> = ({
  item,
  index,
  isEdit = true,
  addElement,
}) => {
  // Retrieve the component array from the item or default to an empty array
  const componentArr = item?.componentArr || [];

  // Access CMS context for state and dispatch functions
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  // Memoize updated pageJson state and component array
  const update = useMemo(
    () => (CMSState?.pageJson ? [...CMSState.pageJson] : []),
    [CMSState?.pageJson]
  );
  const updateComponentArr = useMemo(
    () => (update[index] as PageJsonItem)?.componentArr || [],
    [index, update]
  );

  /**
   * Handles the upload of an SVG file.
   *
   * @param {React.ChangeEvent<HTMLInputElement>} e - The change event triggered by the file input.
   * @param {number} itemIndex - The index of the item in the component array.
   */
  const handleSVGUpload = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>, itemIndex: number) => {
      const fileInput = e.target;
      const file = fileInput.files?.[0];

      // Check if the file is an SVG and its size is less than or equal to 1MB
      if (file && file.type === "image/svg+xml" && file.size <= 1024 * 1024) {
        const formData = new FormData();
        formData.append("path", "components/bannerBox");
        formData.append("filename", `bannerBox${Date.now().toString()}`);
        formData.append("file", file);

        // Save the file and update the component array
        const response = await saveFileService(formData);
        const fileName = response?.data?.data;

        if (response?.status === 200) {
          // Delete the old file if it exists
          if (updateComponentArr[itemIndex]?.file) {
            await deleteFileService({
              data: {
                path: "components/bannerBox",
                filename: updateComponentArr[itemIndex]?.file,
              },
            });
          }

          // Update the component array with the new file
          updateComponentArr[itemIndex] = {
            ...updateComponentArr[itemIndex],
            file: fileName || "",
          };

          const updatedUpdate = [...update];
          updatedUpdate[index] = {
            ...updatedUpdate[index],
            componentArr: updateComponentArr,
          };

          CMSDispatch({
            type: "PAGE_JSON",
            payload: { pageJson: updatedUpdate },
          });

          // Clear the file input value after successful upload
          fileInput.value = "";
        }
      } else {
        // Show error toast and clear the file input value
        toast.custom(<Toast message={themeMessages?.MaxFileSize1MB} />);
        fileInput.value = "";
      }
    },
    [CMSDispatch, index, update, updateComponentArr]
  );

  /**
   * Handles changes to the component fields.
   *
   * @param {string} name - The name of the field to update.
   * @param {string} value - The new value for the field.
   * @param {number} i - The index of the item in the component array.
   */
  const handleChange = useCallback(
    (name: string, value: string, i: number) => {
      updateComponentArr[i] = {
        ...updateComponentArr[i],
        [name]: value,
      };

      update[index] = {
        ...update[index],
        componentArr: updateComponentArr,
      };

      CMSDispatch({
        type: "PAGE_JSON",
        payload: { pageJson: update },
      });
    },
    [update, index, updateComponentArr, CMSDispatch]
  );

  return (
    <div className="bg-full-width bg-colorF3F3F3">
      <div
        className={`${isEdit ? "box-container" : ""} main-content min-h-auto`}
      >
        {componentArr.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-16 !py-12">
            {componentArr.map((row, itemIndex) => (
              <div
                className="col sm:col-span-2 md:col-span-1 relative"
                key={itemIndex}
              >
                {isEdit && (
                  <div className="flex justify-end top-2 right-2 relative">
                    <DeleteElement
                      item={item}
                      index={index}
                      itemIndex={itemIndex}
                    />
                  </div>
                )}
                <BannerBoxComp
                  key={itemIndex}
                  data={{
                    file: row.file,
                    title: row.title,
                    bodyTxt: row.bodyTxt,
                  }}
                  isEdit={isEdit}
                  handleTitleChange={(e) =>
                    handleChange("title", e.target.value, itemIndex)
                  }
                  handleBodyTxtChange={(e) =>
                    handleChange("bodyTxt", e.target.value, itemIndex)
                  }
                  handleSVGUpload={(e) => handleSVGUpload(e, itemIndex)}
                />
              </div>
            ))}
            {isEdit && (
              <div className="col sm:col-span-2 md:col-span-1">
                <ButtonDashed
                  text="Bitte klicken, um ein neues Element hinzuzufügen."
                  onClick={() => addElement && addElement(index, 2)}
                  containerClasses="mb-5"
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default BannerBox;
