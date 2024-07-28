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
    const fileUrl = `/public/components/downloadBox/${fileName}`;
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
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M17.4994 8.74951L8.38756 18.0126C8.05937 18.3408 7.875 18.7859 7.875 19.25C7.875 19.7142 8.05937 20.1593 8.38756 20.4875C8.71575 20.8157 9.16087 21 9.625 21C10.0891 21 10.5342 20.8157 10.8624 20.4875L21.7242 9.47439C22.0492 9.14938 22.307 8.76354 22.4829 8.3389C22.6588 7.91426 22.7494 7.45914 22.7494 6.99951C22.7494 6.53988 22.6588 6.08476 22.4829 5.66012C22.307 5.23548 22.0492 4.84964 21.7242 4.52464C21.3992 4.19963 21.0134 3.94182 20.5888 3.76593C20.1641 3.59004 19.709 3.49951 19.2494 3.49951C18.7897 3.49951 18.3346 3.59004 17.91 3.76593C17.4853 3.94182 17.0995 4.19963 16.7745 4.52464L5.91269 15.5377C4.92812 16.5223 4.375 17.8577 4.375 19.25C4.375 20.6424 4.92812 21.9778 5.91269 22.9624C6.89726 23.9469 8.23261 24.5 9.625 24.5C11.0174 24.5 12.3527 23.9469 13.3373 22.9624L22.3119 13.9995"
                  stroke={themeColors.color0E0E0E}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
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
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M9.40625 12.0325L14 16.625L18.5938 12.0325"
                  stroke={themeColors.color707070}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M14 4.375V16.6218" stroke={themeColors.color707070} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path
                  d="M23.625 16.625V22.75C23.625 22.9821 23.5328 23.2046 23.3687 23.3687C23.2046 23.5328 22.9821 23.625 22.75 23.625H5.25C5.01794 23.625 4.79538 23.5328 4.63128 23.3687C4.46719 23.2046 4.375 22.9821 4.375 22.75V16.625"
                  stroke={themeColors.color707070}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
        {isEdit && <DeleteElement item={item} index={index} itemIndex={index} />}
      </div>
    </>
  );
};

export default DownloadBox;
