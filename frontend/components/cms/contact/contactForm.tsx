import { SubmitHandler, useForm } from "react-hook-form";
import { useState } from "react";
import { themeMessages } from "@main/shared/constants";
import { ContactFormValues } from "@main/shared/interfaces/cmsInterface";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import Dropdown from "@blueprint/frontend/components/dropdown/dropdown";
import FileUpload from "@blueprint/frontend/components/fileUpload/fileUpload";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";

/**
 * ContactForm component for collecting contact information and handling file uploads.
 *
 * @returns {JSX.Element} The rendered ContactForm component.
 */
export const ContactForm = () => {
  const [anlageName, setAnlageName] = useState<string>("");

  /**
   * Handles file input changes, validating the file type and size.
   *
   * @param {React.ChangeEvent<HTMLInputElement>} e - The file input change event.
   */
  const handleAnlage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileInput = e.target;
    const file = fileInput.files?.[0];

    // Check if the file has an allowed extension and its size is less than or equal to 2MB
    if (
      file &&
      ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"].includes(file.type) &&
      file.size <= 2048 * 2048
    ) {
      // Clear any existing error on anlage
      clearErrors("anlage");
      setAnlageName(file.name);
      const files = fileInput.files;
      if (files !== null) {
        const fileList = Array.from(files); // Convert FileList to array of Files
        setValue("anlage", fileList);
      }
    } else {
      // Set an error on anlage
      setError("anlage", {
        type: "manual",
        message: themeMessages.PdfDocAllowed,
      });
      fileInput.value = ""; // Clear the file input value on error
      setAnlageName("");
    }
  };

  // Initialize react-hook-form methods and validation
  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    setError,
    formState: { errors },
  } = useForm<ContactFormValues>();

  /**
   * Handles form submission by preparing and logging form data.
   *
   * @param {ContactFormValues} data - The form data.
   */
  const onSubmit: SubmitHandler<ContactFormValues> = async (data) => {
    console.log("Form data:", data);

    const formData = new FormData();

    // Append form data fields
    formData.append("anrede", data.anrede);
    formData.append("titel", data.titel || "");
    formData.append("vorname", data.vorname);
    formData.append("nachname", data.nachname);
    formData.append("email", data.email);
    formData.append("nachricht", data.nachricht);

    // Append file if present
    if (data.anlage && data.anlage.length > 0) {
      formData.append("anlage", data.anlage[0]);
    }

    console.log("FormData:", formData);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="col-span-1">
          <Dropdown
            label="Anrede"
            fullWidth
            select={true}
            SelectProps={{
              native: false,
              renderValue: (selected) => (selected === "true" ? "Ja" : "Nein"),
            }}
            register={register("anrede", {
              required: themeMessages.RequiredField,
            })}
            error={!!errors.anrede}
            errorMessage={errors?.anrede?.message as string}
            onChange={(e) => {
              setValue(`anrede`, e?.target?.value, {
                shouldValidate: true,
              });
            }}
            options={[
              { label: "männlich", value: "Herr" },
              { label: "weiblich", value: "Frau" },
              { label: "divers", value: " " },
            ]}
          />
        </div>
        <div className="col-span-1">
          <TextInput label="Titel" fullWidth register={register("titel")} />
        </div>
        <div className="col-span-1">
          <TextInput
            label="Vorname"
            fullWidth
            register={register("vorname", {
              required: themeMessages.RequiredField,
            })}
            error={!!errors.vorname}
            errorMessage={errors?.vorname?.message as string}
          />
        </div>
        <div className="col-span-1">
          <TextInput
            label="Nachname"
            fullWidth
            register={register("nachname", {
              required: themeMessages.RequiredField,
            })}
            error={!!errors.nachname}
            errorMessage={errors?.nachname?.message as string}
          />
        </div>
        <div className="col-span-1">
          <TextInput
            label="Email"
            type="email"
            fullWidth
            register={register("email", {
              required: themeMessages.RequiredField,
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
                message: themeMessages.EmailValidation,
              },
            })}
            error={!!errors.email}
            errorMessage={errors?.email?.message as string}
          />
        </div>
        <div className="col-span-1">
          <FileUpload
            label="Meta Picture"
            register={register("anlage")}
            errorMessage={errors?.anlage?.message as string}
            onChange={handleAnlage}
            selectedFileName={anlageName}
          />
        </div>
        <div className="col-span-2">
          <TextInput
            label="Nachricht"
            type="text"
            fullWidth
            multiline
            minRows={4}
            register={register("nachricht", {
              required: themeMessages.RequiredField,
            })}
            error={!!errors.nachricht}
            errorMessage={errors?.nachricht?.message as string}
          />
        </div>
        <div className="col-span-2">
          <ButtonSecondary text="Absenden" type="submit" classes="w-full" />
        </div>
      </div>
    </form>
  );
};
