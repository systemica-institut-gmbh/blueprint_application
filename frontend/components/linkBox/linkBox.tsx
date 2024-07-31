import Toast from "@blueprint/frontend/components/toast/toast";
import { themeMessages } from "@main/shared/constants";
import { LinkBoxProps, PageJsonItem } from "@main/shared/interfaces/cmsInterface";
import { CMSContext } from "context/cms.context";
import { useCallback, useContext, useMemo } from "react";
import toast from "react-hot-toast";
import LinkBoxModel from "./linkBoxModel";
import { themeColors } from "constants/colorCodes";
import { SettingsIcon } from "@blueprint/frontend/components/icons/icons";
import DeleteElement from "views/cms/deleteElement";
import { deleteFileService, saveFileService } from "services/cms/cmsService";
import ButtonDotted from "@blueprint/frontend/components/button/buttonDotted";
import LinkBoxComp from "@blueprint/frontend/components/linkBox/linkBox";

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

  const createHandleSVGUpload = (itemIndex: number) => (e: React.ChangeEvent<HTMLInputElement>) => handleSVGUpload(e, itemIndex);

  const createHandleChange = (itemIndex: number) => (e: React.ChangeEvent<HTMLTextAreaElement>) => handleChange(e.target.name, e.target.value, itemIndex);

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
                  <DeleteElement item={item} index={index} itemIndex={itemIndex} className="!pl-0" />
                </div>
              )}
              <LinkBoxComp
                key={`linkBox${itemIndex}`}
                data={{ link: row?.link, file: row?.file ? `/components/linkBox/${row?.file}` : "", title: row?.title, bodyTxt: row?.bodyTxt }}
                isEdit={isEdit}
                handleSVGUpload={createHandleSVGUpload(itemIndex)}
                handleChange={createHandleChange(itemIndex)}
              />
            </div>
          ))}
          {isEdit && (
            <ButtonDotted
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

export default LinkBox;
