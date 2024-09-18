import { useContext, useEffect, useRef, useState } from "react";
import { PageJsonItem, PictureProps } from "@shared/interfaces/cmsInterface";
import { CMSContext } from "context/cms.context";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { themeMessages } from "@shared/constants";
import PictureModel from "./pictureModel";
import { themeColors } from "constants/colorCodes";
import DeleteElement from "views/cms/deleteElement";
import { DeleteIcon, SettingsIcon } from "@blueprint/frontend/components/icons/icons";
import { deleteFileService, saveFileService } from "services/cms/cmsService";
import PictureComp from "@blueprint/frontend/components/picture/picture";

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

const rotateSize = (width: number, height: number, rotation: number): { width: number; height: number } => {
  const rotRad = getRadianAngle(rotation);

  return {
    width: Math.abs(Math.cos(rotRad) * width) + Math.abs(Math.sin(rotRad) * height),
    height: Math.abs(Math.sin(rotRad) * width) + Math.abs(Math.cos(rotRad) * height),
  };
};

const getMimeTypeFromExtension = (url: string): string => {
  const ext = url.split(".").pop()?.toLowerCase();
  switch (ext) {
    case "jpg":
    case "jpeg":
      return "image/jpeg";
    case "png":
      return "image/png";
    case "gif":
      return "image/gif";
    case "webp":
      return "image/webp";
    default:
      return "image/jpeg";
  }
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
  const { width: bBoxWidth, height: bBoxHeight } = rotateSize(image.width, image.height, 0);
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

  croppedCtx.drawImage(canvas, pixelCrop.x, pixelCrop.y, pixelCrop.width, pixelCrop.height, 0, 0, outputWidth, outputHeight);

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
const Picture: React.FC<PictureProps> = ({ item, index, isEdit = true, closeModel }) => {
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  const [isCropping, setIsCropping] = useState(false); // Flag for user-driven crop actions
  const [crop, setCrop] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const isInitialLoad = useRef(true);

  /**
   * Handle changes in text area inputs and update the component state.
   *
   * @param {string} name - The name of the field to update.
   * @param {React.ChangeEvent<HTMLTextAreaElement>} e - The change event for the text area.
   */
  const handleChange = (name: string, e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const update: PageJsonItem[] = CMSState?.pageJson ? [...CMSState.pageJson] : [];
    update[index] = {
      ...update[index],
      componentObj: { ...update[index].componentObj, [name]: e?.target?.value },
    };

    CMSDispatch({
      type: "PAGE_JSON",
      payload: { pageJson: update },
    });
  };

  /**
   * Handle file upload, validate file size, and update the component state.
   *
   * @param {React.ChangeEvent<HTMLInputElement>} e - The change event for the file input.
   */
  const handleFileUpload = async (file: File) => {
    if (file) {
      const update: PageJsonItem[] = CMSState?.pageJson ? [...CMSState.pageJson] : [];
      // Check if file size is less than or equal to 25MB
      const formData = new FormData();
      formData.append("path", "components/picture");
      formData.append("filename", `picture${Date.now().toString()}`);
      formData.append("file", file);
      const response = await saveFileService(formData);
      const fileName = response?.data?.data;
      if (response?.status === 200) {
        // Delete the old file if it exists
        if (update[index]?.componentObj?.file) {
          /* await deleteFileService({
            data: {
              path: "components/picture",
              filename: update[index]?.componentObj?.file,
            },
          }); */
        }
        // Update the component with the new file name
        update[index] = {
          ...update[index],
          componentObj: { ...update[index].componentObj, file: fileName },
        };
        CMSDispatch({
          type: "PAGE_JSON",
          payload: { pageJson: update },
        });
      }
    }
  };

  const handleOriginalFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileInput = e.target;
    const file = fileInput.files?.[0];

    if (file && file.size <= 5120 * 5120) {
      const update: PageJsonItem[] = CMSState?.pageJson ? [...CMSState.pageJson] : [];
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
          componentObj: { ...update[index].componentObj, fileOriginal: fileName },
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
  const createHandleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => handleChange(e.target.name, e);

  const handleCropEnd = async (_: any, croppedAreaPixels: PixelCrop) => {
    if (isInitialLoad.current) return; // Skip if it's the initial load

    if (!isCropping) return; // Skip if it's not a user-driven crop action

    // Reset the flag
    setIsCropping(false);

    const image = item.componentObj?.fileOriginal ? `/components/picture/${item?.componentObj?.fileOriginal}` : "";
    // Handle cropping
    const mimeType = getMimeTypeFromExtension(image);
    const format = mimeType.split("/")[1];
    const filename = `Picture${Date.now().toString()}.${format}`;

    if (croppedAreaPixels) {
      try {
        const croppedImageBlob = await getCroppedImg(image, croppedAreaPixels, 1080, 444, mimeType);
        if (croppedImageBlob) {
          const croppedImageFile = new File([croppedImageBlob], filename, {
            type: mimeType,
            lastModified: Date.now(),
          });
          setTimeout(() => {
            handleFileUpload(croppedImageFile);
          }, 500);
        }
      } catch (e) {
        console.error(e);
      }
    }
  };

  const handleCropChange = (crop: { x: number; y: number }) => {
    setCrop(crop);
    setIsCropping(true); // Detect when the user starts adjusting the crop
  };

  const removeCrop = () => {
    const update: PageJsonItem[] = CMSState?.pageJson ? [...CMSState.pageJson] : [];
    update[index] = {
      ...update[index],
      componentObj: { ...update[index].componentObj, file: "", fileOriginal: "" },
    };
    CMSDispatch({
      type: "PAGE_JSON",
      payload: { pageJson: update },
    });
  };

  useEffect(() => {
    if (isInitialLoad.current) {
      isInitialLoad.current = false; // Mark initial load as complete
    }
  }, [item.componentObj?.fileOriginal]);

  return (
    <>
      <div className="w-full relative">
        {isEdit && (
          <div className="flex items-center absolute gap-2 right-2 top-2 z-10">
            <div className="cursor-pointer">
              <DeleteIcon color={themeColors?.color3C3C3C} onClick={() => removeCrop()} width="22" height="22" />
            </div>
            <SettingsIcon
              className="cursor-pointer"
              color={themeColors?.color3C3C3C}
              onClick={() => {
                CMSDispatch({
                  type: "ELEMENT_MODEL",
                  payload: {
                    elementModelOpen: true,
                    elementModelContent: <PictureModel closeModel={closeModel} />,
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
            file: item.componentObj?.file ? `/components/picture/${item?.componentObj?.file}` : "",
            pictureAltTxt: item?.componentObj?.pictureAltTxt || "",
            pictureSubTxt: item?.componentObj?.pictureSubTxt || "",
            fileOriginal: item.componentObj?.fileOriginal ? `/components/picture/${item?.componentObj?.fileOriginal}` : "",
          }}
          isEdit={isEdit}
          handleChange={createHandleChange}
          handleOriginalFileUpload={handleOriginalFileUpload}
          handleCropChange={handleCropChange}
          handleCropEnd={handleCropEnd}
          crop={crop}
          key={index}
        />
      </div>
    </>
  );
};

export default Picture;
