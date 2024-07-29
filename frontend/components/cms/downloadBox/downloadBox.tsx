import { DownloadIcon, PinIcon } from "@blueprint/frontend/components/icons/icons";
import Toast from "@blueprint/frontend/components/toast/toast";
import { themeMessages } from "@main/shared/constants";
import { DownloadBoxProps } from "@main/shared/interfaces/cmsInterface";
import { themeColors } from "constants/colorCodes";
import { CMSContext } from "context/cms.context";
import { useContext, useMemo, useState } from "react";
import toast from "react-hot-toast";
import axiosInstance from "utils/axiosInstance";
import DeleteElement from "views/cms/deleteElement";

const DownloadBox: React.FC<DownloadBoxProps> = ({ item, index, isEdit = true }) => {
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };
  const [selectedFileName, setSelectedFileName] = useState<string | null | undefined>(CMSState?.pageJson?.[index]?.componentObj?.fileName ?? "Upload File");

  const update = useMemo(() => (CMSState?.pageJson ? [...CMSState.pageJson] : []), [CMSState?.pageJson]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]?.name;
    setSelectedFileName(selectedFile);
    const fileInput = e.target;
    const file = fileInput.files?.[0];

    if (file && file.size <= 2048 * 2048) {
      const formData = new FormData();
      formData.append("path", "components/downloadBox");
      formData.append("filename", `downloadBox${Date.now().toString()}`);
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
              path: "components/downloadBox",
              filename: update[index]?.file,
            },
          });
        }
        update[index] = {
          ...update[index],
          componentObj: {
            file: fileName || "",
            fileName: selectedFile || "",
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
    link.setAttribute("download", fileName ? fileName : "");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <div className="w-full flex items-center justify-between">
        <div
          className={`flex items-center xs:w-[360px] sm:w-[500px] md:w-[550px] lg:w-[650px] h-[48px] border-[1px] bg-white border-colorD6D8DC justify-between px-3`}
        >
          <div className="flex items-center">
            <label htmlFor={`fileUpload_${index}_${index}`} className="cursor-pointer">
              <PinIcon color={themeColors.color0E0E0E} />
            </label>
            {isEdit && (
              <input
                className="w-full"
                key={`file_${index}_${index}`}
                type="file"
                id={`fileUpload_${index}_${index}`}
                style={{ display: "none" }}
                onChange={(e) => handleFileUpload(e)}
              />
            )}
            <span className={`text-color3C3C3C text-lg font-normal interFonts ml-3`}>{isEdit ? selectedFileName : item?.componentObj?.fileName}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="logo-right cursor-pointer" onClick={() => !isEdit && handleDownload(item?.componentObj?.file)}>
              <DownloadIcon color={themeColors.color707070} />
            </div>
          </div>
        </div>
        {isEdit && <DeleteElement item={item} index={index} itemIndex={index} />}
      </div>
    </>
  );
};

export default DownloadBox;
