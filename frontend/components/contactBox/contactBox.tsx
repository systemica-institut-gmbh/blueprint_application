import { useContext } from "react";
import toast from "react-hot-toast";
import { ContactBoxProps, PageJsonItem } from "@main/shared/interfaces/cmsInterface";
import { CMSContext } from "context/cms.context";
import { themeMessages } from "@main/shared/constants";
import Toast from "@blueprint/frontend/components/toast/toast";
import DeleteElement from "views/cms/deleteElement";
import { deleteFileService, saveFileService } from "services/cms/cmsService";
import ContactBoxComp from "@blueprint/frontend/components/contactBox/contactBox";

const ContactBox: React.FC<ContactBoxProps> = ({ item, index, isEdit = true }) => {
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  const update: PageJsonItem[] = CMSState?.pageJson ? [...CMSState.pageJson] : [];

  const handleChange = (name: string, e: React.ChangeEvent<HTMLInputElement>) => {
    update[index] = {
      ...update[index],
      componentObj: { ...update[index].componentObj, [name]: e.target.value },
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
      formData.append("filename", `contactBox${Date.now()}`);
      formData.append("file", file);

      const response = await saveFileService(formData);
      const fileName = response?.data?.data;

      if (response?.status === 200) {
        if (update[index]?.file) {
          await deleteFileService({
            data: {
              path: "components/contactBox",
              filename: update[index].file,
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

  return (
    <>
      <div className={`bg-colorF3F3F3 pt-6 px-6 relative grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 sm:w-full md:-w-2/3 lg:-w-1/2 xl:w-1/2`}>
        <div className="col sm:col-span-2 md:col-span-1">
          {isEdit && (
            <div className="flex items-center gap-2 absolute right-1 top-1 z-10">
              <DeleteElement item={item} index={index} className="!pl-0" />
            </div>
          )}
          <ContactBoxComp
            data={{
              contactVorname: item.componentObj?.contactVorname,
              contactBodyTxt: item.componentObj?.contactBodyTxt,
              contactNumber: item.componentObj?.contactNumber,
              contactForm: item.componentObj?.contactForm,
              file: item.componentObj?.file,
            }}
            isEdit={isEdit}
            handleChange={handleChange}
            handleFileUpload={handleFileUpload}
          />
        </div>
      </div>
    </>
  );
};

export default ContactBox;
