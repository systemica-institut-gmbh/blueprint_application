import Image from "next/image";
import { useContext } from "react";
import toast from "react-hot-toast";
import uploadFile from "@/public/uploadFile.svg";
import { ContactBoxProps, PageJsonItem } from "@main/shared/interfaces/cmsInterface";
import { CMSContext } from "context/cms.context";
import axiosInstance from "utils/axiosInstance";
import { themeMessages } from "@main/shared/constants";
import Toast from "@blueprint/frontend/components/toast/toast";
import DeleteElement from "views/cms/deleteElement";
import { themeColors } from "constants/colorCodes";

const ContactBox: React.FC<ContactBoxProps> = ({ item, index, isEdit = true }) => {
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  const update: PageJsonItem[] = CMSState?.pageJson ? [...CMSState.pageJson] : [];

  const handleChange = (name: string, e: React.ChangeEvent<HTMLInputElement>) => {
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

    if (file && file.size <= 2048 * 2048) {
      const formData = new FormData();
      formData.append("path", "components/contactBox");
      formData.append("filename", `contactBox${Date.now().toString()}`);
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
              path: "components/contactBox",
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
      toast.custom(<Toast message={themeMessages.MaxFileSize2MB} />);
      fileInput.value = ""; // Clear the file input value on error
    }
  };

  const checkEmailValid = (value: string) => {
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
    return isValid;
  };

  return (
    <>
      <div className={`bg-colorF3F3F3 pt-6 px-6 relative grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 sm:w-full md:-w-2/3 lg:-w-1/2 xl:w-1/2`}>
        <div className="col sm:col-span-2 md:col-span-1">
          {isEdit && (
            <div className="flex items-center gap-2 absolute right-1 top-1 z-10">
              <DeleteElement item={item} index={index} padding={0} />
            </div>
          )}
          {isEdit ? (
            <input
              value={item.componentObj?.contactVorname || ""}
              placeholder="Contact Vorname"
              type="text"
              className={`interFonts text-xl bg-colorF3F3F3 font-bold text-color0E0E0E leading-[30px] outline-none`}
              onChange={(e) => handleChange("contactVorname", e)}
            />
          ) : (
            <p className={`interFonts text-xl bg-colorF3F3F3 font-bold text-color0E0E0E leading-[30px] outline-none`}>{item?.componentObj?.contactVorname}</p>
          )}
          {isEdit ? (
            <input
              value={item.componentObj?.contactBodyTxt || ""}
              placeholder="Contact BodyTxt"
              type="text"
              className={`interFonts text-lg bg-colorF3F3F3 font-normal text-color707070 leading-[30px] outline-none mt-4 md:w-full`}
              onChange={(e) => handleChange("contactBodyTxt", e)}
            />
          ) : (
            <p className={`interFonts text-lg bg-colorF3F3F3 font-normal text-color707070 leading-[30px] text-nowrap outline-none mt-4 whitespace-pre-wrap`}>
              {item?.componentObj?.contactBodyTxt}
            </p>
          )}
          <div className="flex items-center mt-6 w-full">
            <div className="pr-2">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M14.9453 3.75C16.2167 4.09194 17.376 4.76196 18.307 5.69294C19.238 6.62392 19.908 7.78319 20.2499 9.05462"
                  stroke={themeColors.colorD91A32}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M14.1689 6.64844C14.9318 6.8536 15.6274 7.25561 16.186 7.8142C16.7445 8.37279 17.1466 9.06835 17.3517 9.83121"
                  stroke={themeColors.colorD91A32}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8.66965 11.7014C9.44762 13.2919 10.7369 14.5753 12.3309 15.346C12.4475 15.4013 12.5765 15.4252 12.7052 15.4155C12.8339 15.4058 12.9579 15.3627 13.0648 15.2905L15.4119 13.7254C15.5157 13.6562 15.6352 13.6139 15.7594 13.6025C15.8837 13.5911 16.0088 13.6109 16.1235 13.66L20.5144 15.5419C20.6636 15.6052 20.7881 15.7154 20.8693 15.8556C20.9504 15.9959 20.9838 16.1588 20.9643 16.3197C20.8255 17.4057 20.2956 18.4039 19.4739 19.1273C18.6521 19.8508 17.5948 20.2499 16.5 20.25C13.1185 20.25 9.87548 18.9067 7.48439 16.5156C5.0933 14.1245 3.75 10.8815 3.75 7.49997C3.75006 6.40513 4.14918 5.34786 4.87264 4.5261C5.5961 3.70435 6.59428 3.17448 7.68028 3.03569C7.84117 3.01622 8.00403 3.04956 8.14432 3.1307C8.28461 3.21183 8.39473 3.33636 8.4581 3.48552L10.3416 7.88032C10.3903 7.994 10.4101 8.11796 10.3994 8.24116C10.3886 8.36436 10.3475 8.48299 10.2798 8.58647L8.72011 10.9696C8.64912 11.0768 8.60716 11.2006 8.59831 11.3288C8.58947 11.4571 8.61405 11.5855 8.66965 11.7014V11.7014Z"
                  stroke={themeColors.color0E0E0E}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {isEdit ? (
              <input
                value={item.componentObj?.contactNumber || ""}
                placeholder="Contact Number"
                type="text"
                className={`interFonts text-base bg-colorF3F3F3 font-medium text-color707070 leading-6 outline-none w-full`}
                onChange={(e) => handleChange("contactNumber", e)}
                onKeyDown={(e) => {
                  if (e.key === " " || e.key === "+") return;
                  if (e.key >= "0" && e.key <= "9") return;
                  if (e.key === "Backspace" || e.key === "Delete" || e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === "Tab") return;
                  e.preventDefault();
                }}
              />
            ) : (
              <p className={`interFonts text-base bg-colorF3F3F3 font-medium text-color707070 leading-6 outline-none`}>{item?.componentObj?.contactNumber}</p>
            )}
          </div>
          <div className="flex items-center mt-3">
            <div className="pr-2">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M12.375 20.2493H4.46875C4.27813 20.2493 4.09531 20.1735 3.96052 20.0388C3.82573 19.904 3.75 19.7211 3.75 19.5305V11.6242C3.75 10.4916 3.97309 9.37004 4.40654 8.32361C4.83998 7.27718 5.4753 6.32637 6.2762 5.52547C7.0771 4.72456 8.02791 4.08925 9.07435 3.6558C10.1208 3.22236 11.2423 2.99927 12.375 2.99927H12.375C13.5077 2.99927 14.6292 3.22236 15.6756 3.65581C16.7221 4.08925 17.6729 4.72457 18.4738 5.52547C19.2747 6.32638 19.91 7.27719 20.3435 8.32362C20.7769 9.37006 21 10.4916 21 11.6243V11.6243C21 13.9118 20.0913 16.1056 18.4738 17.7231C16.8563 19.3406 14.6625 20.2493 12.375 20.2493Z"
                  stroke={themeColors.color0E0E0E}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12.375 13.125C12.9963 13.125 13.5 12.6213 13.5 12C13.5 11.3787 12.9963 10.875 12.375 10.875C11.7537 10.875 11.25 11.3787 11.25 12C11.25 12.6213 11.7537 13.125 12.375 13.125Z"
                  fill={themeColors.colorD91A32}
                />
                <path
                  d="M7.875 13.125C8.49632 13.125 9 12.6213 9 12C9 11.3787 8.49632 10.875 7.875 10.875C7.25368 10.875 6.75 11.3787 6.75 12C6.75 12.6213 7.25368 13.125 7.875 13.125Z"
                  fill={themeColors.colorD91A32}
                />
                <path
                  d="M16.875 13.125C17.4963 13.125 18 12.6213 18 12C18 11.3787 17.4963 10.875 16.875 10.875C16.2537 10.875 15.75 11.3787 15.75 12C15.75 12.6213 16.2537 13.125 16.875 13.125Z"
                  fill={themeColors.colorD91A32}
                />
              </svg>
            </div>

            {isEdit ? (
              <input
                value={item.componentObj?.contactForm || ""}
                placeholder="Contact Form"
                type="text"
                className={`interFonts text-base bg-colorF3F3F3 font-medium w-full ${
                  item.componentObj?.contactForm && checkEmailValid(item.componentObj?.contactForm) ? "text-color707070" : "text-colorD91A32"
                } leading-6 outline-none`}
                onChange={(e) => handleChange("contactForm", e)}
              />
            ) : (
              <p className={`interFonts text-base bg-colorF3F3F3 font-medium text-color707070 leading-6 outline-none w-full`}>
                {item?.componentObj?.contactForm}
              </p>
            )}
          </div>
        </div>
        <div className="col sm:col-span-2 md:col-span-1 pr-2grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-2 pl-2 mt-2">
          {isEdit ? (
            <>
              <label htmlFor={`fileUpload_${index}_${index}`}>
                <Image
                  src={item.componentObj?.file ? `/public/components/contactBox/${item?.componentObj?.file}` : uploadFile}
                  alt="logo"
                  width={282}
                  height={307}
                  style={{
                    cursor: "pointer",
                  }}
                />
              </label>
              <input
                key={`file_${index}_${item}`}
                type="file"
                id={`fileUpload_${index}_${index}`}
                accept="image/svg+xml"
                style={{ display: "none" }}
                onChange={(e) => handleFileUpload(e)}
              />
            </>
          ) : (
            item?.componentObj?.file && <Image src={`/public/components/contactBox/${item?.componentObj?.file}`} alt="logo" width={282} height={307} />
          )}
        </div>
      </div>
    </>
  );
};

export default ContactBox;
