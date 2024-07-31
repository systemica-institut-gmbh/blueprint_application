import Image from "next/image";
import { useContext } from "react";
import toast from "react-hot-toast";
import { PageJsonItem, PictureProps } from "@main/shared/interfaces/cmsInterface";
import { CMSContext } from "context/cms.context";
import Toast from "@blueprint/frontend/components/toast/toast";
import { themeMessages } from "@main/shared/constants";
import PictureModel from "./pictureModel";
import { themeColors } from "constants/colorCodes";
import DeleteElement from "views/cms/deleteElement";
import { SettingsIcon } from "@blueprint/frontend/components/icons/icons";
import TextArea from "@blueprint/frontend/components/textArea/textArea";
import { deleteFileService, saveFileService } from "services/cms/cmsService";
import PictureComp from "@blueprint/frontend/components/picture/picture";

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
      const response = await saveFileService(formData);
      const fileName = response?.data?.data;
      if (response?.status === 200) {
        if (update[index]?.file) {
          await deleteFileService({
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

  const createHandleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => handleChange(e.target.name, e);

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
            <DeleteElement item={item} index={index} className="!pl-0" />
          </div>
        )}

        <PictureComp
          data={{
            file: item.componentObj?.file ? `/components/picture/${item?.componentObj?.file}` : "",
            pictureAltTxt: item?.componentObj?.pictureAltTxt || "",
            pictureSubTxt: item?.componentObj?.pictureSubTxt || "",
          }}
          isEdit={isEdit}
          handleChange={createHandleChange}
          handleFileUpload={handleFileUpload}
        />
      </div>
    </>
  );
};

export default Picture;
