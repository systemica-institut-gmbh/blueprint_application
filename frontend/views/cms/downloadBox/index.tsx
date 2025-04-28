"use client";

import { useContext, useMemo, useState } from "react";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import DownloadBoxComp from "@blueprint/frontend/components/downloadBox/downloadBox";
import { themeMessages } from "@blueprint/shared/constants";
import { DownloadBoxProps } from "@blueprint/shared/interfaces/cms/cmsInterface";
import { deleteFileService, saveFileService } from "services/cms/cmsService";
import { CMSContext } from "context/cms.context";
import DeleteElement from "../deleteElement";

/**
 * DownloadBox component for displaying and managing file uploads and downloads.
 *
 * @param {DownloadBoxProps} props - The props object containing item, index, and isEdit.
 * @param {any} [props.item] - The item to be managed or displayed.
 * @param {number | null} [props.index] - The index of the item in the component array.
 * @param {boolean} [props.isEdit=true] - Flag indicating whether the component is in edit mode.
 * @returns {JSX.Element} The rendered DownloadBox component.
 */
const DownloadBox: React.FC<DownloadBoxProps> = ({
  item,
  index,
  isEdit = true,
}) => {
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  const [selectedFileName, setSelectedFileName] = useState<string>(
    CMSState?.pageJson?.[index]?.componentObj?.fileName ?? "Upload File"
  );

  // Memoize updated pageJson state
  const update = useMemo(
    () => (CMSState?.pageJson ? [...CMSState.pageJson] : []),
    [CMSState?.pageJson]
  );

  /**
   * Handles file upload and updates the component state.
   *
   * @param {React.ChangeEvent<HTMLInputElement>} e - The change event triggered by the file input.
   */
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]?.name;
    setSelectedFileName(selectedFile || "Upload File");
    const fileInput = e.target;
    const file = fileInput.files?.[0];

    if (file && file.size <= 2048 * 2048) {
      // Check if file size <= 2MB
      const formData = new FormData();
      formData.append("path", "components/downloadBox");
      formData.append("filename", `downloadBox${Date.now().toString()}`);
      formData.append("file", file);
      const response = await saveFileService(formData);
      const fileName = response?.data?.data;
      if (response?.status === 200) {
        if (update[index]?.componentObj?.file) {
          await deleteFileService({
            data: {
              path: "components/downloadBox",
              filename: update[index]?.componentObj?.file,
            },
          });
        }
        update[index] = {
          ...update[index],
          componentObj: {
            file: fileName || "",
            fileName: selectedFile || "Upload File",
          },
        };
        CMSDispatch({
          type: "PAGE_JSON",
          payload: { pageJson: update },
        });

        fileInput.value = ""; // Clear the file input value after successful upload
      }
    } else {
      toast.custom(<Toast message={themeMessages?.MaxFileSize2MB} />);
      fileInput.value = ""; // Clear the file input value on error
    }
  };

  /**
   * Handles file download by creating a temporary link and triggering a download.
   *
   * @param {string} [fileName] - The name of the file to download.
   */
  const handleDownload = (fileName?: string) => {
    if (!fileName) return;
    const fileUrl = `/components/downloadBox/${item?.componentObj?.file}`;

    const link = document.createElement("a");
    link.href = fileUrl;
    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full flex items-center justify-between">
      <DownloadBoxComp
        fileName={
          isEdit
            ? selectedFileName
            : item?.componentObj?.fileName || "Upload File"
        }
        isEdit={isEdit}
        handleFileUpload={handleFileUpload}
        handleDownload={handleDownload}
      />
      {isEdit && <DeleteElement item={item} index={index} itemIndex={index} />}
    </div>
  );
};

export default DownloadBox;
