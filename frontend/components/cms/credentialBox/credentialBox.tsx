import Image from "next/image";
import React, { useCallback, useContext, useMemo } from "react";
import uploadFile from "@/public/uploadFile.svg";
import toast from "react-hot-toast";
import { CredentialBoxProps, PageJsonItem } from "@main/shared/interfaces/cmsInterface";
import { CMSContext } from "context/cms.context";
import axiosInstance from "utils/axiosInstance";
import Toast from "@blueprint/frontend/components/toast/toast";
import { themeMessages } from "@main/shared/constants";
import DeleteElement from "views/cms/deleteElement";
import { themeInputSizes } from "constants/inputSizes";
import Textarea from "components/textArea/textArea";

export const CredentialBox: React.FC<CredentialBoxProps> = ({ item, index, isEdit = true, addElement }) => {
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  const componentArr = item?.componentArr || [];

  const update: PageJsonItem[] = useMemo(() => (CMSState?.pageJson ? [...CMSState.pageJson] : []), [CMSState.pageJson]);

  const updateComponentArr = useMemo(() => (update[index] as PageJsonItem)?.componentArr || [], [index, update]);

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

  const handleSVGUpload = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>, itemIndex: number) => {
      const fileInput = e.target;
      const file = fileInput.files?.[0];

      // Check if the file is an SVG and its size is less than or equal to 1MB
      if (file && file.type === "image/svg+xml" && file.size <= 1024 * 1024) {
        const formData = new FormData();
        formData.append("path", "components/credentialBox");
        formData.append("filename", `credentialBox${Date.now().toString()}`);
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

          fileInput.value = ""; // Clear the file input value after successful upload
        }
      } else {
        toast.custom(<Toast message={themeMessages?.MaxFileSize1MB} />);
        fileInput.value = ""; // Clear the file input value on error
      }
    },
    [CMSDispatch, index, update, updateComponentArr]
  );

  return (
    <div className={`w-full bg-colorF3F3F3`}>
      <div className="manage-content">
        {componentArr.length > 0 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-2 w-5/6 pt-10">
              <div className="flex flex-col">
                {isEdit ? (
                  <Textarea
                    value={item.componentObj?.tagLineHeader || ""}
                    placeholder="Tagline Header"
                    rows={1}
                    className={`text-C28 bg-colorF3F3F3 font-bold text-color3C3C3C leading-[33.88px] py-2 bg-transparent resize-none`}
                    onChange={(e) => handleChange("tagLineHeader", e?.target?.value, index)}
                  />
                ) : (
                  <p className={`interFonts text-C28 bg-colorF3F3F3 font-bold text-color3C3C3C leading-[33.88px] py-2 outline-none whitespace-pre-wrap`}>
                    {item?.componentObj?.tagLineHeader}
                  </p>
                )}
                {isEdit ? (
                  <Textarea
                    value={item.componentObj?.tagLineHeaderBody || ""}
                    placeholder="Tagline Header Body"
                    rows={3}
                    className={`text-base bg-colorF3F3F3 font-normal resize:none text-color707070 leading-6 py-2 bg-transparent resize-none`}
                    onChange={(e) => handleChange("tagLineHeaderBody", e?.target?.value, index)}
                    disabled={!isEdit}
                  />
                ) : (
                  <p
                    className={`interFonts text-base bg-colorF3F3F3 font-normal resize:none text-color707070 leading-6 py-2 outline-none md:w-1/2 whitespace-pre-wrap`}
                  >
                    {item?.componentObj?.tagLineHeaderBody}
                  </p>
                )}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-12">
              {componentArr?.map((row, itemIndex) => (
                <div key={itemIndex} className={`sm:col-span-2 md:col-span-1 relative`}>
                  {isEdit && (
                    <div className="flex items-center gap-2 absolute right-0 top-[-25px]">
                      <DeleteElement item={item} index={index} itemIndex={itemIndex} padding={0} />
                    </div>
                  )}
                  <div className="flex items-end flex-wrap">
                    <div className="w-1/3">
                      {isEdit ? (
                        <>
                          <label htmlFor={`fileUpload_${index}_${itemIndex}`}>
                            <Image
                              src={row?.file ? `/public/components/credentialBox/${row?.file}` : uploadFile}
                              alt="logo"
                              width={273}
                              height={255}
                              style={{
                                cursor: "pointer",
                                paddingRight: 20,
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
                        </>
                      ) : (
                        row?.file && (
                          <Image style={{ paddingRight: 20 }} src={`/public/components/credentialBox/${row?.file}`} alt="logo" width={273} height={255} />
                        )
                      )}
                    </div>

                    <div className="flex flex-col w-2/3 pb-6">
                      {isEdit ? (
                        <Textarea
                          value={row?.tagLineTitle || ""}
                          placeholder="Tagline Title"
                          className={`text-xl bg-colorF3F3F3 font-semibold text-color3C3C3C leading-6 py-2 bg-transparent resize-none`}
                          onChange={(e) => handleChange("tagLineTitle", e?.target?.value, itemIndex)}
                          disabled={!isEdit}
                          rows={1}
                        />
                      ) : (
                        <p className={`interFonts text-xl bg-colorF3F3F3 font-semibold text-color3C3C3C leading-6 py-2 outline-none w-full`}>
                          {row?.tagLineTitle}
                        </p>
                      )}
                      {isEdit ? (
                        <Textarea
                          value={row?.tagLineBody || ""}
                          placeholder="Tagline Body"
                          rows={4}
                          className={`text-base bg-colorF3F3F3 font-normal text-color707070 leading-6 py-2 bg-transparent resize-none`}
                          onChange={(e) => handleChange("tagLineBody", e?.target?.value, itemIndex)}
                        />
                      ) : (
                        <p
                          className={`interFonts text-base bg-colorF3F3F3 font-normal resize:none text-color707070 leading-6 py-2 outline-none break-words max-w-80 whitespace-pre-wrap`}
                        >
                          {row?.tagLineBody}
                        </p>
                      )}
                      {isEdit ? (
                        <Textarea
                          value={row?.tagLineVorname || ""}
                          placeholder="Tagline Vorname"
                          className={`text-base bg-colorF3F3F3 font-semibold text-colorD91A32 leading-6 py-2 bg-transparent resize-none`}
                          onChange={(e) => handleChange("tagLineVorname", e?.target?.value, itemIndex)}
                          disabled={!isEdit}
                          rows={1}
                        />
                      ) : (
                        <p
                          className={`interFonts text-base bg-colorF3F3F3 font-semibold text-colorD91A32 leading-6 py-2 outline-none w-full whitespace-pre-wrap`}
                        >
                          {row?.tagLineVorname}
                        </p>
                      )}
                      {isEdit ? (
                        <Textarea
                          rows={1}
                          value={row?.tagLineFirma || ""}
                          placeholder="Tagline Firma"
                          className={`text-base bg-colorF3F3F3 font-semibold text-color707070 leading-6 py-2 bg-transparent resize-none`}
                          onChange={(e) => handleChange("tagLineFirma", e?.target?.value, itemIndex)}
                          disabled={!isEdit}
                        />
                      ) : (
                        <p className={`interFonts text-base bg-colorF3F3F3 font-semibold text-color707070 leading-6  outline-none w-full whitespace-pre-wrap`}>
                          {row?.tagLineFirma}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {isEdit && (
                <div
                  className={`box-shadow-hover px-4 py-4 border-[1px] border-dashed bg-white border-AddMoreBtnBorder cursor-pointer flex justify-center items-start sm:col-span-2 md:col-span-1 mb-5 ${
                    themeInputSizes.InputStyle === 2 ? "rounded-md" : ""
                  }`}
                  onClick={() => addElement && addElement(index, 3)}
                >
                  <button type="button" className={`font-normal text-base interFonts text-color707070 items-center justify-center `}>
                    Bitte klicken, um ein neues Element hinzuzufügen.
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CredentialBox;
