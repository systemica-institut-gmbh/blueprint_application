import Toast from "@blueprint/frontend/components/toast/toast";
import { themeMessages } from "@main/shared/constants";
import { CMSContext } from "context/cms.context";
import { useContext, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { deleteFileService, saveFileService } from "services/cms/cmsService";
import DeleteElement from "views/cms/deleteElement";
import DownloadBoxComp from "@blueprint/frontend/components/downloadBox/downloadBox";
import { DownloadBoxProps } from "@main/shared/interfaces/cmsInterface";

const DownloadBox: React.FC<DownloadBoxProps> = ({ item, index, isEdit = true }) => {
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  const [selectedFileName, setSelectedFileName] = useState<string>(CMSState?.pageJson?.[index]?.componentObj?.fileName ?? "Upload File");

  const update = useMemo(() => (CMSState?.pageJson ? [...CMSState.pageJson] : []), [CMSState?.pageJson]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]?.name;
    setSelectedFileName(selectedFile || "Upload File");
    const fileInput = e.target;
    const file = fileInput.files?.[0];

    if (file && file.size <= 2048 * 2048) {
      const formData = new FormData();
      formData.append("path", "components/downloadBox");
      formData.append("filename", `downloadBox${Date.now().toString()}`);
      formData.append("file", file);
      const response = await saveFileService(formData);
      const fileName = response?.data?.data;
      if (response?.status === 200) {
        if (update[index]?.file) {
          await deleteFileService({
            data: {
              path: "components/downloadBox",
              filename: update[index]?.file,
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

  const handleDownload = (fileName?: string) => {
    const fileUrl = `/components/downloadBox/${fileName}`;
    const link = document.createElement("a");
    link.href = fileUrl;
    link.setAttribute("download", fileName || "");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full flex items-center justify-between">
      <DownloadBoxComp
        fileName={isEdit ? selectedFileName : item?.componentObj?.fileName || "Upload File"}
        isEdit={isEdit}
        handleFileUpload={handleFileUpload}
        handleDownload={handleDownload}
      />
      {isEdit && <DeleteElement item={item} index={index} itemIndex={index} />}
    </div>
  );
};

export default DownloadBox;
