"use client";

import { useCallback, useContext, useMemo } from "react";
import LinkBoxModel from "./linkBoxModel";
import { themeMessages } from "@blueprint/shared/constants";
import {
  LinkBoxProps,
  PageJsonItem,
} from "@blueprint/shared/interfaces/cms/cmsInterface";
import { SettingsIcon } from "@blueprint/frontend/components/icons/icons";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import ButtonDashed from "@blueprint/frontend/components/button/buttonDashed";
import LinkBoxComp from "@blueprint/frontend/components/linkBox/linkBox";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import { CMSContext } from "context/cms.context";
import DeleteElement from "../deleteElement";
import { deleteFileService, saveFileService } from "services/cms/cmsService";

/**
 * linkBoxContainer component displays a grid of link boxes and allows editing or adding new boxes.
 *
 * @param {LinkBoxProps} props - The properties for the linkBoxContainer component.
 * @param {object} props.item - The item data to be displayed.
 * @param {number} props.index - The index of the item in the list.
 * @param {boolean} [props.isEdit=true] - Flag indicating whether the component is in edit mode.
 * @param {Function} [props.addElement] - Function to add a new element.
 * @param {Function} [props.closeModel] - Function to close the model dialog.
 *
 * @returns {JSX.Element} The rendered linkBoxContainer component.
 */
const linkBoxContainer: React.FC<LinkBoxProps> = ({
  item,
  index,
  isEdit = true,
  addElement,
  closeModel,
}) => {
  // Context for managing CMS state and dispatching actions.
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  // Array of components to display, derived from the item prop.
  const componentArr = item?.componentArr || [];

  // Memoized array for updating page JSON.
  const update: PageJsonItem[] = useMemo(
    () => (CMSState?.pageJson ? [...CMSState.pageJson] : []),
    [CMSState.pageJson]
  );

  //  Memoized array of components to update.
  const updateComponentArr = useMemo(() => {
    if (typeof index === "number") {
      return (update[index] as PageJsonItem)?.componentArr || [];
    }
    return [];
  }, [index, update]);

  /**
   * Handles the SVG file upload, saving the file and updating the component array.
   *
   * @param {React.ChangeEvent<HTMLInputElement>} e - The file input change event.
   * @param {number} itemIndex - The index of the item being updated.
   */
  const handleSVGUpload = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>, itemIndex: number) => {
      const file = e.target?.files?.[0];

      // Check if the file is an SVG and its size is less than or equal to 1MB
      if (file && file.type === "image/svg+xml" && file.size <= 1024 * 1024) {
        const formData = new FormData();
        formData.append("path", "components/linkBox");
        formData.append("filename", `linkBox_${Date.now().toString()}`);
        formData.append("file", file);
        const response = await saveFileService(formData);
        const fileName = response?.data?.data;
        if (response?.status === 200) {
          if (updateComponentArr[itemIndex]?.file) {
            await deleteFileService({
              data: {
                path: "components/linkBox",
                filename: updateComponentArr[itemIndex]?.file,
              },
            });
          }
          updateComponentArr[itemIndex] = {
            ...updateComponentArr[itemIndex],
            file: fileName || "",
          };
          if (typeof index === "number") {
            update[index] = {
              ...update[index],
              componentArr: updateComponentArr,
            };
            CMSDispatch({ type: "PAGE_JSON", payload: { pageJson: update } });
          }

          e.target.value = ""; // Clear the file input value after successful upload
        }
      } else {
        toast.custom(<Toast message={themeMessages.MaxFileSize1MB} />);
        e.target.value = ""; // Clear the file input value on error
      }
    },
    [CMSDispatch, index, update, updateComponentArr]
  );

  /**
   * Handles changes to the component properties.
   *
   * @param {string} name - The name of the property to update.
   * @param {string} value - The new value for the property.
   * @param {number} i - The index of the item being updated.
   */
  const handleChange = useCallback(
    (name: string, value: string, i: number) => {
      if (typeof index === "number") {
        updateComponentArr[i] = { ...updateComponentArr[i], [name]: value };
        update[index] = { ...update[index], componentArr: updateComponentArr };
        CMSDispatch({ type: "PAGE_JSON", payload: { pageJson: update } });
      }
    },
    [CMSDispatch, index, update, updateComponentArr]
  );

  /**
   * Creates a handler for SVG file uploads.
   *
   * @param {number} itemIndex - The index of the item being updated.
   * @returns {Function} The event handler function.
   */
  const createHandleSVGUpload =
    (itemIndex: number) => (e: React.ChangeEvent<HTMLInputElement>) =>
      handleSVGUpload(e, itemIndex);

  /**
   * Creates a handler for changes to text areas.
   *
   * @param {number} itemIndex - The index of the item being updated.
   * @returns {Function} The event handler function.
   */
  const createHandleChange =
    (itemIndex: number) => (e: React.ChangeEvent<HTMLTextAreaElement>) =>
      handleChange(e.target.name, e.target.value, itemIndex);

  return (
    <>
      {componentArr.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {componentArr?.map((row, itemIndex) => (
            <div
              key={itemIndex}
              className={`box-shadow-hover min-h-[197px] h-auto border-[1px] bg-white border-AddMoreBtnBorder p-4 relative ${!isEdit ? "cursor-pointer" : ""}`}
              onClick={() => {
                if (!isEdit && row?.link) {
                  const link = row.link.startsWith("http")
                    ? row.link
                    : `https://${row.link}`;
                  window.location.href = link;
                }
              }}
            >
              {isEdit && (
                <div className="flex items-center gap-2 absolute right-2 top-2 z-10">
                  <SettingsIcon
                    color={themeColors?.color3C3C3C}
                    className="cursor-pointer"
                    onClick={() => {
                      CMSDispatch({
                        type: "ELEMENT_MODEL",
                        payload: {
                          elementModelOpen: true,
                          elementModelContent: (
                            <LinkBoxModel closeModel={closeModel} />
                          ),
                          clickedEleIndex: index !== null ? index : null,
                          clickedArrEleIndex: itemIndex,
                          tempElement: CMSState?.pageJson?.[index!],
                        },
                      });
                    }}
                  />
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
                  file: row?.file ? `/components/linkBox/${row?.file}` : "",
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
                typeof index === "number" && addElement && addElement(index, 2);
              }}
              containerClasses={`min-h-[197px] h-auto : ""}`}
            />
          )}
        </div>
      )}
    </>
  );
};

export default linkBoxContainer;
