import Toast from "@blueprint/frontend/components/toast/toast";
import { themeMessages } from "@main/shared/constants";
import { LinkBoxProps, PageJsonItem } from "@main/shared/interfaces/cmsInterface";
import { CMSContext } from "context/cms.context";
import Image from "next/image";
import { useCallback, useContext, useMemo } from "react";
import toast from "react-hot-toast";
import axiosInstance from "utils/axiosInstance";
import LinkBoxModel from "./linkBoxModel";
import { themeColors } from "constants/colorCodes";
import { themeInputSizes } from "constants/inputSizes";
import { SettingsIcon } from "@blueprint/frontend/components/icons/icons";
import DeleteElement from "views/cms/deleteElement";
import Textarea from "components/textArea/textArea";

const LinkBox: React.FC<LinkBoxProps> = ({ item, index, isEdit = true, addElement, closeModel }) => {
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  const componentArr = item?.componentArr || [];

  const update: PageJsonItem[] = useMemo(() => (CMSState?.pageJson ? [...CMSState.pageJson] : []), [CMSState.pageJson]);

  const updateComponentArr = useMemo(() => {
    if (typeof index === "number") {
      return (update[index] as PageJsonItem)?.componentArr || [];
    }
    return [];
  }, [index, update]);

  const handleSVGUpload = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>, itemIndex: number) => {
      const fileInput = e.target;
      const file = fileInput.files?.[0];

      // Check if the file is an SVG and its size is less than or equal to 1MB
      if (file && file.type === "image/svg+xml" && file.size <= 1024 * 1024) {
        const formData = new FormData();
        formData.append("path", "components/linkBox");
        formData.append("filename", `linkBox_${Date.now().toString()}`);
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
            CMSDispatch({
              type: "PAGE_JSON",
              payload: { pageJson: update },
            });
          }

          fileInput.value = ""; // Clear the file input value after successful upload
        }
      } else {
        toast.custom(<Toast message={themeMessages.MaxFileSize1MB} />);
        fileInput.value = ""; // Clear the file input value on error
      }
    },
    [CMSDispatch, index, update, updateComponentArr]
  );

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

  return (
    <>
      {componentArr.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {componentArr?.map((row, itemIndex) => (
            <div
              key={itemIndex}
              className={`box-shadow-hover min-h-[197px] h-auto border-[1px] bg-white border-AddMoreBtnBorder p-4 relative ${!isEdit ? "cursor-pointer" : ""}`}
              onClick={() => !isEdit && window.open(row?.link?.startsWith("http") ? row?.link : `https://${row?.link}`, "_blank")}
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
                          elementModelContent: <LinkBoxModel closeModel={closeModel} />,
                          clickedEleIndex: index !== null ? index : null,
                          clickedArrEleIndex: itemIndex,
                          tempElement: CMSState?.pageJson?.[index!],
                        },
                      });
                    }}
                  />
                  <DeleteElement item={item} index={index} itemIndex={itemIndex} padding={0} />
                </div>
              )}

              {isEdit ? (
                <div className="flex items-center w-[48px] h-[48px]">
                  <label htmlFor={`fileUpload_${index}_${itemIndex}`}>
                    <Image
                      src={row?.file ? `/components/linkBox/${row?.file}` : "/uploadFile.svg"}
                      alt="logo"
                      width={48}
                      height={48}
                      style={{
                        cursor: "pointer",
                      }}
                    />
                  </label>
                  <input
                    className="w-full"
                    key={`file_${index}_${itemIndex}`}
                    type="file"
                    id={`fileUpload_${index}_${itemIndex}`}
                    accept="image/svg+xml"
                    style={{ display: "none" }}
                    onChange={(e) => handleSVGUpload(e, itemIndex)}
                  />
                </div>
              ) : (
                row?.file && (
                  <div className="flex items-center w-[48px] h-[48px]">
                    <Image src={`/components/linkBox/${row?.file}`} alt="logo" width={48} height={48} />
                  </div>
                )
              )}

              <div className={`${row?.file ? "pt-5" : "pt-0"} pb-3`}>
                {isEdit ? (
                  <Textarea
                    rows={1}
                    value={row?.title || ""}
                    placeholder="Title"
                    className={`text-lg font-semibold text-color3C3C3C leading-6 bg-transparent w-full py-2`}
                    onChange={(e) => handleChange("title", e?.target?.value, itemIndex)}
                    disabled={!isEdit}
                  />
                ) : (
                  <p className={`interFonts text-lg font-semibold text-color3C3C3C leading-6 py-2 outline-none w-full bg-transparent whitespace-pre-wrap`}>
                    {row?.title}
                  </p>
                )}
              </div>
              {isEdit ? (
                <Textarea
                  value={row?.bodyTxt || ""}
                  placeholder="Bodytext"
                  className={`text-lg font-normal text-color707070 leading-6 bg-transparent w-full py-2`}
                  onChange={(e) => handleChange("bodyTxt", e.target.value, itemIndex)}
                  disabled={!isEdit}
                  rows={2}
                />
              ) : (
                <p className={`interFonts text-lg font-normal text-color707070 leading-6 py-2 outline-none w-full bg-transparent whitespace-pre-wrap`}>
                  {row?.bodyTxt}
                </p>
              )}
            </div>
          ))}
          {isEdit && (
            <div
              className={`box-shadow-hover min-h-[197px] h-auto border-[1px] border-dashed bg-white border-AddMoreBtnBorder p-4 cursor-pointer ${
                themeInputSizes?.InputStyle === 2 ? "rounded-md" : ""
              }`}
              onClick={() => {
                typeof index === "number" && addElement && addElement(index, 2);
              }}
            >
              <button type="button" className={`font-normal text-base interFonts text-color707070 items-center justify-center hover:bg-white`}>
                Bitte klicken, um ein neues Element hinzuzufügen.
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default LinkBox;
