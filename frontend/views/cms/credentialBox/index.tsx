"use client";

import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import ButtonDashed from "@blueprint/frontend/components/button/buttonDashed";
import CredentialBoxComp, {
  CredentialBoxHeaders,
} from "@blueprint/frontend/components/credentialBox/credentialBox";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { themeMessages } from "@blueprint/shared/constants";
import {
  CredentialBoxProps,
  PageJsonItem,
} from "@blueprint/shared/interfaces/cms/cmsInterface";
import { CMSContext } from "context/cms.context";
import { deleteFileService, saveFileService } from "services/cms/cmsService";
import DeleteElement from "../deleteElement";

/**
 * CredentialBox component for displaying and managing credential information.
 *
 * @param {CredentialBoxProps} props - The props object containing item, index, isEdit, and addElement.
 * @param {any} [props.item] - The item to be managed or displayed.
 * @param {number | null} [props.index] - The index of the item in the component array.
 * @param {boolean} [props.isEdit=true] - Flag indicating whether the component is in edit mode.
 * @param {(index: number, newItemCount: number) => void} [props.addElement] - Function to add a new element.
 * @returns {JSX.Element} The rendered CredentialBox component.
 */
export const CredentialBox: React.FC<CredentialBoxProps> = ({
  item,
  index,
  isEdit = true,
  addElement,
}) => {
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  const componentArr = item?.componentArr || [];

  // Memoize updated pageJson state
  const update: PageJsonItem[] = useMemo(
    () => (CMSState?.pageJson ? [...CMSState.pageJson] : []),
    [CMSState.pageJson]
  );

  // Memoize componentArr for the current item
  const updateComponentArr = useMemo(
    () => (update[index] as PageJsonItem)?.componentArr || [],
    [index, update]
  );

  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    // Check for mobile view on client side
    setIsMobile(window.innerWidth < 630);

    const handleResize = () => {
      setIsMobile(window.innerWidth < 630);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Handles changes to input fields.
  const handleChange = useCallback(
    (name: string, value: string, i: number) => {
      if (name === "tagLineHeader" || name === "tagLineHeaderBody") {
        update[index] = {
          ...update[index],
          componentObj: {
            ...update[index].componentObj,
            [name]: value,
          },
        };
      } else {
        updateComponentArr[i] = {
          ...updateComponentArr[i],
          [name]: value,
        };
        update[index] = {
          ...update[index],
          componentArr: updateComponentArr,
        };
      }

      CMSDispatch({
        type: "PAGE_JSON",
        payload: { pageJson: update },
      });
    },
    [CMSDispatch, index, update, updateComponentArr]
  );

  // Handles SVG file upload.
  const handleSVGUpload = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>, itemIndex: number) => {
      const file = e.target.files?.[0];

      if (file && file.type === "image/svg+xml" && file.size <= 8192 * 8192) {
        // 8192 is for temp 1024 should be here
        // Check if file is SVG and <= 1MB
        const formData = new FormData();
        formData.append("path", "components/credentialBox");
        formData.append("filename", `credentialBox${Date.now()}`);
        formData.append("file", file);

        const response = await saveFileService(formData);
        const fileName = response?.data?.data;

        if (response?.status === 200) {
          if (updateComponentArr[itemIndex]?.file) {
            await deleteFileService({
              data: {
                path: "components/credentialBox",
                filename: updateComponentArr[itemIndex]?.file,
              },
            });
          }

          updateComponentArr[itemIndex] = {
            ...updateComponentArr[itemIndex],
            file: fileName || "",
          };
          update[index] = {
            ...update[index],
            componentArr: updateComponentArr,
          };

          CMSDispatch({
            type: "PAGE_JSON",
            payload: { pageJson: update },
          });

          e.target.value = ""; // Clear the file input value
        }
      } else {
        toast.custom(<Toast message={themeMessages?.MaxFileSize1MB} />);
        e.target.value = ""; // Clear the file input value on error
      }
    },
    [CMSDispatch, index, update, updateComponentArr]
  );

  // Creates a file upload handler specific to an item index
  const createHandleSVGUpload =
    (itemIndex: number) => (e: React.ChangeEvent<HTMLInputElement>) =>
      handleSVGUpload(e, itemIndex);

  return (
    <div className="bg-full-width bg-colorF3F3F3">
      <div
        className={`${isEdit ? "box-container " : ""}main-content min-h-auto`}
      >
        {componentArr.length > 0 && (
          <>
            <CredentialBoxHeaders
              data={{
                tagLineHeader: item.componentObj?.tagLineHeader,
                tagLineHeaderBody: item.componentObj?.tagLineHeaderBody,
              }}
              isEdit={isEdit}
              handleChange={(name, value) => handleChange(name, value, index)}
            />

            <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-2">
              {componentArr
                .slice(0, isMobile ? 1 : componentArr.length)
                .map((row, itemIndex) => (
                  <div
                    key={itemIndex}
                    className="sm:col-span-2 md:col-span-1 relative"
                  >
                    {isEdit && (
                      <div className="flex items-center gap-2 absolute right-0 top-[-25px]">
                        <DeleteElement
                          item={item}
                          index={index}
                          itemIndex={itemIndex}
                          className="!pl-0"
                        />
                      </div>
                    )}
                    <CredentialBoxComp
                      data={{
                        tagLineTitle: row?.tagLineTitle,
                        tagLineBody: row?.tagLineBody,
                        tagLineVorname: row?.tagLineVorname,
                        tagLineFirma: row?.tagLineFirma,
                        file: row?.file,
                      }}
                      isEdit={isEdit}
                      handleChange={(e) =>
                        handleChange(e.target.name, e.target.value, itemIndex)
                      }
                      handleFileUpload={createHandleSVGUpload(itemIndex)}
                    />
                  </div>
                ))}
              {isEdit && (
                <ButtonDashed
                  text="Bitte klicken, um ein neues Element hinzuzufügen."
                  onClick={() => addElement && addElement(index, 3)}
                  containerClasses="sm:col-span-2 md:col-span-1"
                />
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CredentialBox;
