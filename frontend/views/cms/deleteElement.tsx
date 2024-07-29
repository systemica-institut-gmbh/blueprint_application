import { CancelIcon } from "@blueprint/frontend/components/icons/icons";
import { DeleteElementProps, fileToBeDeleteItem } from "@main/shared/interfaces/cmsInterface";
import { CMSState } from "@main/shared/interfaces/contextInterface";
import { themeColors } from "constants/colorCodes";
import { CMSContext } from "context/cms.context";
import { useRouter } from "next/router";
import React, { useContext } from "react";
import axiosInstance from "utils/axiosInstance";

const DeleteElement: React.FC<DeleteElementProps> = ({ item, index, itemIndex, padding = 5 }) => {
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {} as CMSState,
    dispatch: () => {},
  };

  const router = useRouter();
  const { pageId } = router.query;

  const handleDelete = async (deleteIndex: number) => {
    if (pageId) {
      let newElement: fileToBeDeleteItem | null = null;
      const fileToDelete: fileToBeDeleteItem[] = CMSState?.fileToBeDelete ?? [];

      if (item) {
        const fileName = item.componentArr?.[deleteIndex]?.file ?? item.componentObj?.file ?? "";

        if (fileName) {
          newElement = { fileName, componentName: item.component };

          CMSDispatch({
            type: "FILE_TO_BE_DELETE",
            payload: {
              fileToBeDelete: [...fileToDelete, newElement],
            },
          });
        }
      }
    } else if (item !== null && item !== undefined) {
      if (["downloadBox", "bannerBox", "linkBox", "credentialBox", "contactBox", "picture"].includes(item.component)) {
        const fileToDelete = item.componentArr?.[deleteIndex]?.file || item?.componentObj?.file;

        if (fileToDelete) {
          await axiosInstance.delete(`/cms/deleteFile`, {
            data: {
              path: `components/${item.component}`,
              filename: fileToDelete,
            },
          });
        }
      }
    }

    const updatedPageJson = CMSState?.pageJson ? [...CMSState.pageJson] : [];
    if (index !== null && index !== undefined) {
      const componentArr = item?.componentArr || [];
      const updateComponentArr = componentArr.filter((_, i) => i !== deleteIndex);
      updatedPageJson[index].componentArr = updateComponentArr;

      if (updateComponentArr.length === 0) {
        updatedPageJson.splice(index, 1);
      }
    }

    CMSDispatch({
      type: "PAGE_JSON",
      payload: { pageJson: updatedPageJson },
    });
  };

  return (
    <>
      <div
        className={`cursor-pointer pl-${(padding !== null || padding !== undefined) && padding}`}
        onClick={() => {
          index !== null && index !== undefined && handleDelete(itemIndex !== null && itemIndex !== undefined ? itemIndex : index);
        }}
      >
        <CancelIcon color={themeColors?.color3C3C3C} />
      </div>
    </>
  );
};

export default DeleteElement;
