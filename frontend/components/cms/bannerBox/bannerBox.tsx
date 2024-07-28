import Image from "next/image";
import { useCallback, useContext, useMemo } from "react";
import toast from "react-hot-toast";
import uploadFile from "@/public/uploadFile.svg";
import { BannerBoxProps, PageJsonItem } from "@main/shared/interfaces/cmsInterface";
import { CMSContext } from "context/cms.context";
import axiosInstance from "utils/axiosInstance";
import Toast from "@blueprint/frontend/components/toast/toast";
import { themeMessages } from "@main/shared/constants";
import { themeInputSizes } from "constants/inputSizes";
import DeleteElement from "views/cms/deleteElement";
import Textarea from "components/textArea/textArea";

const BannerBox: React.FC<BannerBoxProps> = ({ item, index, isEdit = true, addElement }) => {
  const componentArr = item?.componentArr || [];
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  const update = useMemo(() => (CMSState?.pageJson ? [...CMSState.pageJson] : []), [CMSState?.pageJson]);
  const updateComponentArr = useMemo(() => (update[index] as PageJsonItem)?.componentArr || [], [index, update]);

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
        const response = await axiosInstance.post(`/cms/saveFile`, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
        const fileName = response?.data?.data;
        if (response?.status === 200) {
          if (updateComponentArr[itemIndex]?.file) {
            await axiosInstance.delete(`/cms/deleteFile`, {
              data: {
                path: "components/bannerBox",
                filename: updateComponentArr[itemIndex]?.file,
              },
            });
          }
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

          fileInput.value = ""; // Clear the file input value after successful upload
        }
      } else {
        toast.custom(<Toast message={themeMessages?.MaxFileSize1MB} />);
        fileInput.value = ""; // Clear the file input value on error
      }
    },
    [CMSDispatch, index, update, updateComponentArr]
  );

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
    <div className={`w-full bg-colorF3F3F3`}>
      {componentArr.length > 0 && (
        <div className="manage-content grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-16 py-14">
          {componentArr?.map((row, itemIndex) => (
            <div className="col sm:col-span-2 md:col-span-1 relative" key={itemIndex}>
              {isEdit && (
                <div className="flex justify-end top-2 right-2 relative">
                  <DeleteElement item={item} index={index} itemIndex={itemIndex} />
                </div>
              )}

              <div className="flex items-center">
                {isEdit ? (
                  <div className="flex items-center w-[31px] h-[31px]">
                    <label htmlFor={`fileUpload_${index}_${itemIndex}`}>
                      <Image
                        src={row?.file ? `/public/components/bannerBox/${row?.file}` : uploadFile}
                        alt="logo"
                        width={31}
                        height={31}
                        style={{
                          cursor: "pointer",
                          marginRight: 2,
                        }}
                      />
                    </label>
                    <input
                      key={`file_${index}_${itemIndex}`}
                      type="file"
                      id={`fileUpload_${index}_${itemIndex}`}
                      accept="image/svg+xml"
                      style={{ display: "none" }}
                      onChange={(e) => handleSVGUpload(e, itemIndex)}
                    />
                  </div>
                ) : (
                  row?.file && <Image src={`/public/components/bannerBox/${row?.file}`} alt="logo" width={31} height={31} />
                )}
                {isEdit ? (
                  <input
                    value={row?.title || ""}
                    placeholder="Title"
                    type="text"
                    className={`${isEdit ? "pl-2" : ""} interFonts text-C28 w-full font-bold py-1 bg-colorF3F3F3 outline-none bg-transparent`}
                    onChange={(e) => handleChange("title", e?.target?.value, itemIndex)}
                    disabled={!isEdit}
                  />
                ) : (
                  <p className={`interFonts text-C28 w-full font-bold py-1 bg-colorF3F3F3 outline-none bg-transparent whitespace-pre-wrap`}>{row?.title}</p>
                )}
              </div>
              {isEdit ? (
                <Textarea
                  value={row?.bodyTxt || ""}
                  placeholder="Bodytext"
                  className={`font-normal text-base text-color707070 bg-colorF3F3F3 py-1 bg-transparent`}
                  onChange={(e) => handleChange("bodyTxt", e?.target?.value, itemIndex)}
                  disabled={!isEdit}
                />
              ) : (
                <p className={`interFonts font-normal text-base w-full text-color707070 bg-colorF3F3F3 py-1 outline-none bg-transparent whitespace-pre-wrap`}>
                  {row?.bodyTxt}
                </p>
              )}
            </div>
          ))}
          {isEdit && (
            <div className="col sm:col-span-2 md:col-span-1">
              <div
                className={`box-shadow-hover h-full px-4 py-4 border-[1px] border-dashed bg-white border-AddMoreBtnBorder cursor-pointer flex justify-center items-start mb-5 ${
                  themeInputSizes?.InputStyle === 2 ? "rounded-md" : ""
                }`}
                onClick={() => addElement && addElement(index, 2)}
              >
                <button type="button" className={`font-normal text-base interFonts text-color707070 items-center justify-center`}>
                  Bitte klicken, um ein neues Element hinzuzufügen.
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default BannerBox;
