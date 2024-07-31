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
import { deleteFileService, saveFileService } from "services/cms/cmsService";
import PictureComp from "@blueprint/frontend/components/picture/picture";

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

  // Get the current state of pageJson
  const update: PageJsonItem[] = CMSState?.pageJson ? [...CMSState.pageJson] : [];

  /**
   * Handle changes in text area inputs and update the component state.
   *
   * @param {string} name - The name of the field to update.
   * @param {React.ChangeEvent<HTMLTextAreaElement>} e - The change event for the text area.
   */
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

  /**
   * Handle file upload, validate file size, and update the component state.
   *
   * @param {React.ChangeEvent<HTMLInputElement>} e - The change event for the file input.
   */
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileInput = e.target;
    const file = fileInput.files?.[0];

    if (file && file.size <= 5120 * 5120) {
      // Check if file size is less than or equal to 25MB
      const formData = new FormData();
      formData.append("path", "components/picture");
      formData.append("filename", `Picture${Date.now().toString()}`);
      formData.append("file", file);
      const response = await saveFileService(formData);
      const fileName = response?.data?.data;
      if (response?.status === 200) {
        // Delete the old file if it exists
        if (update[index]?.file) {
          await deleteFileService({
            data: {
              path: "components/picture",
              filename: update[index]?.file,
            },
          });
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
