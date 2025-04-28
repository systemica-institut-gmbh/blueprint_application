"use client";

import { useCallback, useContext, useMemo } from "react";
import { useRouter } from "next/navigation";
import { themeMessages } from "@blueprint/shared/constants";
import {
  MultiContactBoxProps,
  PageJsonItem,
} from "@blueprint/shared/interfaces/cms/cmsInterface";
import LinkBoxComp from "@blueprint/frontend/components/linkBox/linkBox";
import ButtonDashed from "@blueprint/frontend/components/button/buttonDashed";
import { SettingsIcon } from "@blueprint/frontend/components/icons/icons";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import { deleteFileService, saveFileService } from "services/cms/cmsService";
import { CMSContext } from "context/cms.context";
import ContactModel from "views/cms/contact/contactModel";
import DeleteElement from "views/cms/deleteElement";

/**
 * MultiContactBox component displays a list of contact items with edit functionality.
 *
 * @param {MultiContactBoxProps} props - The properties for the MultiContactBox component.
 * @param {object} props.item - The item containing the list of contact components.
 * @param {number} props.index - The index of the item in the list.
 * @param {boolean} [props.isEdit=true] - Flag indicating if the component is in edit mode.
 * @param {Function} [props.addElement] - Function to add a new contact item.
 *
 * @returns {JSX.Element} The rendered MultiContactBox component.
 */
const MultiContactBox: React.FC<MultiContactBoxProps> = ({
  item,
  index,
  isEdit = true,
  addElement,
  closeModel,
}) => {
  const router = useRouter();
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  // Get the component array from the item
  const componentArr = item?.componentArr || [];

  // Memoize the pageJson state
  const update: PageJsonItem[] = useMemo(
    () => (CMSState?.pageJson ? [...CMSState.pageJson] : []),
    [CMSState.pageJson]
  );

  // Memoize the component array for the current index
  const updateComponentArr = useMemo(() => {
    if (typeof index === "number") {
      return (update[index] as PageJsonItem)?.componentArr || [];
    }
    return [];
  }, [index, update]);

  /**
   * Handle the SVG file upload and update the state.
   *
   * @param {React.ChangeEvent<HTMLInputElement>} e - The change event for the file input.
   * @param {number} itemIndex - The index of the item in the component array.
   */
  const handleSVGUpload = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>, itemIndex: number) => {
      const fileInput = e.target;
      const file = fileInput.files?.[0];

      // Check if the file is an SVG and its size is less than or equal to 1MB
      if (file && file.type === "image/svg+xml" && file.size <= 1024 * 1024) {
        const formData = new FormData();
        formData.append("path", "components/multiContactBox");
        formData.append("filename", `multiContactBox_${Date.now().toString()}`);
        formData.append("file", file);
        const response = await saveFileService(formData);
        const fileName = response?.data?.data;
        if (response?.status === 200) {
          // Delete the old file if it exists
          if (updateComponentArr[itemIndex]?.file) {
            await deleteFileService({
              data: {
                path: "components/multiContactBox",
                filename: updateComponentArr[itemIndex]?.file,
              },
            });
          }
          // Update the component array with the new file name
          updateComponentArr[itemIndex] = {
            ...updateComponentArr[itemIndex],
            file: fileName || "",
          };
          if (typeof index === "number") {
            update[index] = {
              ...update[index],
              componentArr: updateComponentArr,
            };
            CMSDispatch({
              type: "PAGE_JSON",
              payload: { pageJson: update },
            });
          }

          fileInput.value = ""; // Clear the file input value after successful upload
        }
      } else {
        // Show error toast for invalid file
        toast.custom(<Toast message={themeMessages?.MaxFileSize1MB} />);
        fileInput.value = ""; // Clear the file input value on error
      }
    },
    [CMSDispatch, index, update, updateComponentArr]
  );

  /**
   * Handle change in text area value and update the state.
   *
   * @param {string} name - The name of the field to update.
   * @param {string} value - The new value for the field.
   * @param {number} i - The index of the item in the component array.
   */
  const handleChange = useCallback(
    (name: string, value: string, i: number) => {
      if (typeof index === "number") {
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
      }
    },
    [CMSDispatch, index, update, updateComponentArr]
  );

  // Create handlers for SVG upload and text area change
  const createHandleSVGUpload =
    (itemIndex: number) => (e: React.ChangeEvent<HTMLInputElement>) =>
      handleSVGUpload(e, itemIndex);
  const createHandleChange =
    (itemIndex: number) => (e: React.ChangeEvent<HTMLTextAreaElement>) =>
      handleChange(e.target.name, e.target.value, itemIndex);

  return (
    <>
      {componentArr.length > 0 && (
        <>
          {isEdit && (
            <div className="flex justify-end pb-2 gap-2">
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
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {componentArr?.map((row, itemIndex) => (
              <div
                key={itemIndex}
                className={`box-shadow-hover min-h-[197px] h-auto border-[1px] bg-white border-AddMoreBtnBorder p-4 relative ${
                  !isEdit ? "cursor-pointer" : ""
                }`}
                onClick={() => {
                  if (!isEdit) {
                    CMSDispatch({
                      type: "KONTAKT_PAGE",
                      payload: {
                        kontaktPage: {
                          title: row.title || "",
                          bodyTxt: row.bodyTxt || "",
                          email: item?.componentObj?.email || "",
                        },
                      },
                    });
                    router.push("/contact");
                  }
                }}
              >
                {isEdit && (
                  <div className="flex items-center gap-2 absolute right-2 top-2 z-10">
                    <DeleteElement
                      item={item}
                      index={index}
                      itemIndex={itemIndex}
                      className="!pl-0"
                    />
                  </div>
                )}

                <LinkBoxComp
                  key={`linkBox${itemIndex}`}
                  data={{
                    link: row?.link,
                    file: row?.file
                      ? `/components/multiContactBox/${row?.file}`
                      : "",
                    title: row?.title,
                    bodyTxt: row?.bodyTxt,
                  }}
                  isEdit={isEdit}
                  handleSVGUpload={createHandleSVGUpload(itemIndex)}
                  handleChange={createHandleChange(itemIndex)}
                />
              </div>
            ))}
            {isEdit && (
              <ButtonDashed
                text="Bitte klicken, um ein neues Element hinzuzufügen."
                onClick={() => {
                  typeof index === "number" &&
                    addElement &&
                    addElement(index, 2);
                }}
                containerClasses={`min-h-[197px] h-auto`}
              />
            )}
          </div>
        </>
      )}
    </>
  );
};

export default MultiContactBox;
