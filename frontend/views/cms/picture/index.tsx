"use client";

import { useContext, useEffect, useRef } from "react";
import PictureModel from "./pictureModel";
import { themeMessages } from "@blueprint/shared/constants";
import {
  PageJsonItem,
  PictureProps,
} from "@blueprint/shared/interfaces/cms/cmsInterface";
import { getMimeTypeFromExtension } from "@blueprint/shared/utils/file/getMimeTypeExtension";
import {
  DeleteIcon,
  SettingsIcon,
} from "@blueprint/frontend/components/icons/icons";
import PictureComp from "@blueprint/frontend/components/picture/picture";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import { CMSContext } from "context/cms.context";
import DeleteElement from "../deleteElement";
import { deleteFileService, saveFileService } from "services/cms/cmsService";

interface PixelCrop {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface Flip {
  horizontal: boolean;
  vertical: boolean;
}

const createImage = (url: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const image = new Image();
    image.addEventListener("load", () => resolve(image));
    image.addEventListener("error", (error) => reject(error));
    image.setAttribute("crossOrigin", "anonymous");
    image.src = url;
  });

const getRadianAngle = (degreeValue: number): number => {
  return (degreeValue * Math.PI) / 180;
};

const rotateSize = (
  width: number,
  height: number,
  rotation: number
): { width: number; height: number } => {
  const rotRad = getRadianAngle(rotation);

  return {
    width:
      Math.abs(Math.cos(rotRad) * width) + Math.abs(Math.sin(rotRad) * height),
    height:
      Math.abs(Math.sin(rotRad) * width) + Math.abs(Math.cos(rotRad) * height),
  };
};

const getCroppedImg = async (
  imageSrc: string,
  pixelCrop: PixelCrop,
  outputWidth: number,
  outputHeight: number,
  mimeType: string,
  flip: Flip = { horizontal: false, vertical: false }
): Promise<Blob | null> => {
  const image = await createImage(imageSrc);
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  if (!ctx) return null;

  const rotRad = getRadianAngle(0);
  const { width: bBoxWidth, height: bBoxHeight } = rotateSize(
    image.width,
    image.height,
    0
  );
  canvas.width = bBoxWidth;
  canvas.height = bBoxHeight;
  ctx.translate(bBoxWidth / 2, bBoxHeight / 2);
  ctx.rotate(rotRad);
  ctx.scale(flip.horizontal ? -1 : 1, flip.vertical ? -1 : 1);
  ctx.translate(-image.width / 2, -image.height / 2);
  ctx.drawImage(image, 0, 0);

  const croppedCanvas = document.createElement("canvas");
  const croppedCtx = croppedCanvas.getContext("2d");
  if (!croppedCtx) return null;

  croppedCanvas.width = outputWidth;
  croppedCanvas.height = outputHeight;

  croppedCtx.drawImage(
    canvas,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    0,
    0,
    outputWidth,
    outputHeight
  );

  return new Promise<Blob | null>((resolve, reject) => {
    croppedCanvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error("Failed to create Blob"));
      }
    }, mimeType);
  });
};

/**
 * Picture component for displaying and editing picture details.
 *
 * @param {PictureProps} props - The properties for the Picture component.
 * @param {object} props.item - The item containing picture data.
 * @param {number} props.index - The index of the item in the list.
 * @param {boolean} [props.isEdit=true] - Flag indicating if the component is in edit mode.
 * @param {Function} [props.closeModel] - Function to close the picture model.
 *
 * @returns {JSX.Element} The rendered Picture component.
 */
const Picture: React.FC<PictureProps> = ({
  item,
  index,
  isEdit = true,
  closeModel,
}) => {
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };
  const update: PageJsonItem[] = CMSState?.pageJson
    ? [...CMSState.pageJson]
    : [];

  const isInitialLoad = useRef(true);
  /**
   * Handle changes in text area inputs and update the component state.
   *
   * @param {string} name - The name of the field to update.
   * @param {React.ChangeEvent<HTMLTextAreaElement>} e - The change event for the text area.
   */
  const handleChange = (
    name: string,
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    update[index] = {
      ...update[index],
      componentObj: { ...update[index].componentObj, [name]: e?.target?.value },
    };

    CMSDispatch({
      type: "PAGE_JSON",
      payload: { pageJson: update },
    });
  };

  const handleOriginalFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const fileInput = e.target;
    const file = fileInput.files?.[0];

    if (file && file.size <= 5120 * 5120) {
      const formData = new FormData();
      formData.append("path", "components/picture");
      formData.append("filename", `pictureOriginal${Date.now().toString()}`);
      formData.append("file", file);
      const response = await saveFileService(formData);
      const fileName = response?.data?.data;
      if (response?.status === 200) {
        // Delete the old file if it exists
        if (update[index]?.componentObj?.fileOriginal) {
          await deleteFileService({
            data: {
              path: "components/picture",
              filename: update[index]?.componentObj?.fileOriginal,
            },
          });
        }

        // Update the component with the new file name
        update[index] = {
          ...update[index],
          componentObj: {
            ...update[index].componentObj,
            fileOriginal: fileName,
          },
        };
        CMSDispatch({
          type: "PAGE_JSON",
          payload: { pageJson: update },
        });

        fileInput.value = ""; // Clear the file input value after successful upload
      }
    } else {
      // Show error toast if file is too large
      toast.custom(<Toast message={themeMessages?.MaxFileSize5MB} />);
      fileInput.value = ""; // Clear the file input value on error
    }
  };

  // Create handler for text area change
  const createHandleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) =>
    handleChange(e.target.name, e);

  const handleCropEnd = async (_: any, croppedAreaPixels: PixelCrop) => {
    if (isInitialLoad.current) return; // Skip initial load

    const image = item.componentObj?.fileOriginal
      ? `/components/picture/${item?.componentObj?.fileOriginal}`
      : "";
    const mimeType = getMimeTypeFromExtension(image);

    if (croppedAreaPixels) {
      try {
        const croppedImageBlob = await getCroppedImg(
          image,
          croppedAreaPixels,
          1080,
          444,
          mimeType
        );

        const format = mimeType.split("/")[1];
        const filename = `picture${Date.now().toString()}`;
        if (croppedImageBlob) {
          const croppedImageFile = new File(
            [croppedImageBlob],
            `${filename}.${format}`,
            {
              type: mimeType,
              lastModified: Date.now(),
            }
          );

          update[index] = {
            ...update[index],
            componentObj: {
              ...update[index].componentObj,
              fileBlob: croppedImageFile,
            },
          };

          CMSDispatch({
            type: "PAGE_JSON",
            payload: { pageJson: update },
          });
        }
      } catch (e) {
        console.log(e);
      }
    }
  };

  const handleCropChange = (newCrop: { x: number; y: number }) => {
    setTimeout(() => {
      update[index] = {
        ...update[index],
        componentObj: { ...update[index].componentObj, position: newCrop },
      };

      CMSDispatch({
        type: "PAGE_JSON",
        payload: { pageJson: update },
      });
    }, 100);
  };

  const removeCrop = () => {
    update[index] = {
      ...update[index],
      componentObj: {
        ...update[index].componentObj,
        file: "",
        fileOriginal: "",
      },
    };
    CMSDispatch({
      type: "PAGE_JSON",
      payload: { pageJson: update },
    });
  };

  useEffect(() => {
    if (isInitialLoad.current) {
      isInitialLoad.current = false; // Mark initial load as complete
      const position = update[index]?.componentObj?.position;

      if (position) {
        update[index] = {
          ...update[index],
          componentObj: { ...update[index].componentObj, position: position },
        };

        CMSDispatch({
          type: "PAGE_JSON",
          payload: { pageJson: update },
        });
      }
    }
  }, [item.componentObj, CMSState?.pageJson]); // Dependencies include CMSState?.pageJson and item.componentObj

  return (
    <>
      <div className="w-full relative">
        {isEdit && (
          <div className="flex items-center absolute gap-2 right-2 top-2 z-10">
            <div className="cursor-pointer">
              <DeleteIcon
                color={themeColors?.color3C3C3C}
                onClick={() => removeCrop()}
                width="22"
                height="22"
              />
            </div>
            <SettingsIcon
              className="cursor-pointer"
              color={themeColors?.color3C3C3C}
              onClick={() => {
                CMSDispatch({
                  type: "ELEMENT_MODEL",
                  payload: {
                    elementModelOpen: true,
                    elementModelContent: (
                      <PictureModel closeModel={closeModel} />
                    ),
                    clickedEleIndex: index !== null ? index : null,
                    tempElement: {},
                  },
                });
              }}
            />
            <DeleteElement item={item} index={index} className="!pl-0" />
          </div>
        )}

        <PictureComp
          data={{
            file: item.componentObj?.file
              ? `/components/picture/${item?.componentObj?.file}`
              : "",
            pictureAltTxt: item?.componentObj?.pictureAltTxt || "",
            pictureSubTxt: item?.componentObj?.pictureSubTxt || "",
            fileBlob: item?.fileBlob,
            fileOriginal: item.componentObj?.fileOriginal
              ? `/components/picture/${item?.componentObj?.fileOriginal}`
              : "",
          }}
          isEdit={isEdit}
          handleChange={createHandleChange}
          handleOriginalFileUpload={handleOriginalFileUpload}
          handleCropChange={handleCropChange}
          handleCropEnd={handleCropEnd}
          crop={
            item.componentObj?.position
              ? item.componentObj?.position
              : { x: 0, y: 0 }
          }
          key={index}
        />
      </div>
    </>
  );
};

export default Picture;
