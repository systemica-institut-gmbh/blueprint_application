import Image from "next/image";
import { useContext } from "react";
import toast from "react-hot-toast";
import uploadFile from "@/public/uploadFile.svg";
import { PageJsonItem, PictureProps } from "@main/shared/interfaces/cmsInterface";
import { CMSContext } from "context/cms.context";
import axiosInstance from "utils/axiosInstance";
import Toast from "@blueprint/frontend/components/toast/toast";
import { themeMessages } from "@main/shared/constants";
import PictureModel from "./pictureModel";
import { themeColors } from "constants/colorCodes";
import DeleteElement from "views/cms/deleteElement";
import { SettingsIcon } from "components/cms/icons/icons";
import Textarea from "components/textArea/textArea";

const Picture: React.FC<PictureProps> = ({ item, index, isEdit = true, closeModel }) => {
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  const update: PageJsonItem[] = CMSState?.pageJson ? [...CMSState.pageJson] : [];

  const handleChange = (name: string, e: React.ChangeEvent<HTMLTextAreaElement>) => {
    update[index] = {
      ...update[index],
      componentObj: { ...update[index].componentObj, [name]: e?.target?.value },
    };

    CMSDispatch({
      type: "PAGE_JSON",
      payload: { pageJson: update },
    });
  };
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileInput = e.target;
    const file = fileInput.files?.[0];

    if (file && file.size <= 5120 * 5120) {
      const formData = new FormData();
      formData.append("path", "components/picture");
      formData.append("filename", `Picture${Date.now().toString()}`);
      formData.append("file", file);
      const response = await axiosInstance.post(`/cms/saveFile`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      const fileName = response?.data?.data;
      if (response?.status === 200) {
        if (update[index]?.file) {
          await axiosInstance.delete(`/cms/deleteFile`, {
            data: {
              path: "components/picture",
              filename: update[index]?.file,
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
      toast.custom(<Toast message={themeMessages?.MaxFileSize5MB} />);
      fileInput.value = ""; // Clear the file input value on error
    }
  };
  return (
    <>
      <div className="w-full relative">
        {isEdit && (
          <div className="flex items-center absolute gap-2 right-2 top-2 z-10">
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
            <DeleteElement item={item} index={index} padding={0} />
          </div>
        )}
        <div className="w-full pt-10">
          {isEdit ? (
            <>
              <label htmlFor={`fileUpload_${index}_${index}`}>
                <Image
                  src={item.componentObj?.file ? `/public/components/picture/${item?.componentObj?.file}` : uploadFile}
                  alt={item?.componentObj?.pictureAltTxt ?? "picture"}
                  width={item.componentObj?.file ? 1080 : 250}
                  height={item.componentObj?.file ? 444 : 100}
                  layout={item.componentObj?.file ? `responsive` : `intrinsic`}
                  style={{
                    cursor: "pointer",
                  }}
                />
              </label>
              <input
                key={`file_${index}_${item}`}
                type="file"
                id={`fileUpload_${index}_${index}`}
                accept="image/png, image/jpeg, image/jpg, image/svg+xml"
                style={{ display: "none" }}
                onChange={(e) => handleFileUpload(e)}
              />
            </>
          ) : (
            <Image
              src={`/public/components/picture/${item?.componentObj?.file}`}
              alt={item?.componentObj?.pictureAltTxt ?? "picture"}
              width={item.componentObj?.file ? 1080 : 250}
              height={item.componentObj?.file ? 444 : 100}
              layout={item.componentObj?.file ? `responsive` : `intrinsic`}
            />
          )}
        </div>
        {isEdit ? (
          <Textarea
            value={item?.componentObj?.pictureSubTxt || ""}
            placeholder="Picture SubText"
            rows={3}
            className="pt-10 text-sm font-semibold resize:none text-color989898 leading-[18px] py-4 w-1/2"
            onChange={(e) => handleChange("pictureSubTxt", e)}
          />
        ) : (
          item?.componentObj?.pictureSubTxt !== "" && (
            <p className="pt-10 interFonts text-sm font-semibold resize:none text-color989898 leading-[18px] py-4 outline-none whitespace-pre-wrap">
              {item?.componentObj?.pictureSubTxt}
            </p>
          )
        )}
      </div>
    </>
  );
};

export default Picture;
