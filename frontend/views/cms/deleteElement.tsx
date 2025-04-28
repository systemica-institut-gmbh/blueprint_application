"use client";

import React, { useContext } from "react";
import { useParams, useRouter } from "next/navigation";
import { CancelIcon } from "@blueprint/frontend/components/icons/icons";
import {
  DeleteElementProps,
  fileToBeDeleteItem,
} from "@blueprint/shared/interfaces/cms/cmsInterface";
import { CMSState } from "@blueprint/shared/interfaces/contextInterface";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import { deleteFileService } from "services/cms/cmsService";
import { CMSContext } from "context/cms.context";

/**
 * DeleteElement component provides functionality to delete a file and update the CMS state.
 *
 * @param {DeleteElementProps} props - The props for the component.
 * @param {fileToBeDeleteItem} props.item - The item to be deleted.
 * @param {number} props.index - The index of the item in the page JSON array.
 * @param {number} props.itemIndex - The index of the item within its component array.
 * @param {string} [props.className] - Optional additional CSS classes for styling.
 * @returns {JSX.Element} The rendered delete icon element.
 */
const DeleteElement: React.FC<DeleteElementProps> = ({
  item,
  index,
  itemIndex,
  className = "",
}) => {
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {} as CMSState,
    dispatch: () => {},
  };

  const router = useRouter();
  const { pageId } = useParams();

  /**
   * Handles the deletion of an item, including updating the CMS state and possibly deleting the file from the server.
   *
   * @param {number} deleteIndex - The index of the file to be deleted in the component array.
   * @returns {Promise<void>}
   */
  const handleDelete = async (deleteIndex: number) => {
    if (pageId) {
      let newElement: fileToBeDeleteItem | null = null;
      const fileToDelete: fileToBeDeleteItem[] = CMSState?.fileToBeDelete ?? [];

      if (item) {
        const fileName =
          item.componentArr?.[deleteIndex]?.file ??
          item.componentObj?.file ??
          "";

        if (fileName) {
          newElement = { fileName, componentName: item.component };

          // Dispatch action to update the list of files to be deleted
          CMSDispatch({
            type: "FILE_TO_BE_DELETE",
            payload: {
              fileToBeDelete: [...fileToDelete, newElement],
            },
          });
        }
      }
    } else if (item !== null && item !== undefined) {
      if (
        [
          "downloadBox",
          "bannerBox",
          "linkBox",
          "credentialBox",
          "contactBox",
          "picture",
        ].includes(item.component)
      ) {
        const fileToDelete =
          item.componentArr?.[deleteIndex]?.file || item?.componentObj?.file;

        if (fileToDelete) {
          // Call service to delete the file from the server
          await deleteFileService({
            data: {
              path: `components/${item.component}`,
              filename: fileToDelete,
            },
          });
        }
      }
    }

    // Update page JSON after deletion
    const updatedPageJson = CMSState?.pageJson ? [...CMSState.pageJson] : [];
    if (index !== null && index !== undefined) {
      const componentArr = item?.componentArr || [];
      const updateComponentArr = componentArr.filter(
        (_, i) => i !== deleteIndex
      );
      updatedPageJson[index].componentArr = updateComponentArr;

      if (updateComponentArr.length === 0) {
        updatedPageJson.splice(index, 1);
      }
    }

    // Dispatch action to update the page JSON in the CMS state
    CMSDispatch({
      type: "PAGE_JSON",
      payload: { pageJson: updatedPageJson },
    });
  };

  return (
    <>
      {/* Delete icon, triggers handleDelete on click */}
      <div
        className={`cursor-pointer pl-5 ${className}`}
        onClick={() => {
          index !== null &&
            index !== undefined &&
            handleDelete(
              itemIndex !== null && itemIndex !== undefined ? itemIndex : index
            );
        }}
      >
        <CancelIcon color={themeColors?.color3C3C3C} />
      </div>
    </>
  );
};

export default DeleteElement;
