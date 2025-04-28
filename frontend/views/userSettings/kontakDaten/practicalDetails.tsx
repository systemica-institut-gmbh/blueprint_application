"use client";

import { useContext } from "react";
import { ColorResult } from "react-color";
import { themeInputSizes } from "@blueprint/frontend/constants/inputSizes";
import { themeMessages } from "@blueprint/shared/constants";
import { UserSettingValues } from "@blueprint/shared/interfaces/user/userInterface";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import FileUpload from "@blueprint/frontend/components/fileUpload/fileUpload";
import ColorPicker from "@blueprint/frontend/components/colorPicker/colorPicker";
import { useFormContext } from "@blueprint/frontend/components/hookForm/hookForm";
import { AuthContext } from "context/auth.context";

/**
 * The PracticalDetails component renders a form section for practical details and customization.
 * It includes fields for practice title, practice description, logo upload, and primary color selection.
 * It uses the context to get the current user data and the form context for handling form inputs.
 *
 * @param {Object} props - The component props.
 * @param {string} props.logoName - The current logo file name.
 * @param {Function} props.setLogoName - Function to set the logo file name.
 * @returns {JSX.Element} The rendered PracticalDetails component.
 */
const PracticalDetails: React.FC<{
  setLogoName: (value: string) => void;
  logoName: string;
}> = ({ logoName, setLogoName }) => {
  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: { email: "" } },
  };

  const authStateUserData = AuthState?.userData as UserSettingValues;

  const {
    register,
    setValue,
    clearErrors,
    setError,
    watch,
    formState: { errors },
  } = useFormContext();

  /**
   * Handles the logo file input change event.
   * Validates the file type and size, sets the logo name, and updates the form value.
   * Sets an error if the file is invalid and clears the input value.
   *
   * @param {React.ChangeEvent<HTMLInputElement>} e - The change event for the file input.
   */
  const handleLogo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileInput = e.target;
    const file = fileInput.files?.[0];

    // Check if the file has an allowed extension and its size is less than or equal to 1MB
    if (
      file &&
      ["image/svg+xml", "image/png", "image/jpeg", "image/jpg"].includes(
        file.type
      ) &&
      file.size <= 1024 * 1024
    ) {
      // Clear any existing error on logo
      clearErrors("logo");
      setLogoName(file.name);
      const files = fileInput.files;
      if (files !== null) {
        const fileList = Array.from(files); // Convert FileList to array of Files
        setValue("logo", fileList);
      }
    } else {
      // Set an error on logo
      setError("logo", {
        type: "manual",
        message: themeMessages.PngSVGImgAllowed,
      });
      fileInput.value = ""; // Clear the file input value on error
      setLogoName("");
    }
  };

  return (
    <>
      <p className={`font-bold text-xl text-color0E0E0E interFonts pt-10 pb-6`}>
        Praxisangaben und Personalisierung
      </p>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="md:col-span-1">
          <TextInput
            label="Praxistitel [optional]"
            fullWidth
            register={register("praxistitel")}
            error={!!errors.praxistitel}
            errorMessage={errors?.praxistitel?.message as string}
            InputLabelProps={{
              shrink: authStateUserData?.practiceTitle ? true : undefined,
            }}
            multiline
          />
        </div>
        <div className="md:col-span-1">
          <TextInput
            label="Praxisbezeichnung [optional]"
            fullWidth
            register={register("praxisbezeichnung")}
            error={!!errors.praxisbezeichnung}
            errorMessage={errors?.praxisbezeichnung?.message as string}
            InputLabelProps={{
              shrink: authStateUserData?.practiceName ? true : undefined,
            }}
            multiline
          />
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        <div className="md:col-span-1">
          <FileUpload
            label="Logo [optional]"
            register={register("logo")}
            errorMessage={errors?.logo?.message as string}
            onChange={handleLogo}
            selectedFileName={logoName}
          />
        </div>
        <div className="md:col-span-1">
          <TextInput
            id="Primärfarbe"
            label="Primärfarbe [optional]"
            InputLabelProps={{
              shrink:
                watch("primärfarbe") || authStateUserData?.primärfarbe
                  ? true
                  : undefined,
            }}
            inputProps={{
              className: "text-base",
            }}
            fullWidth
            register={register("primärfarbe")}
            error={!!errors.primärfarbe}
            errorMessage={errors?.primärfarbe?.message as string}
            onChange={(e) => {
              let value = e?.target?.value.slice(0, 6).toUpperCase();
              setValue &&
                setValue("primärfarbe", value, {
                  shouldValidate: true,
                });
            }}
            InputProps={{
              startAdornment: (
                <p
                  className={`${themeInputSizes.InputStyle === 1 ? "pt-[16px]" : ""}`}
                >
                  #
                </p>
              ),
              endAdornment: (
                <ColorPicker
                  selectedColor={`#${watch("primärfarbe")}` || ""}
                  onChange={(color: ColorResult) => {
                    const hexColor = color.hex.substring(1).toUpperCase(); // Remove '#' and convert to uppercase
                    setValue && setValue("primärfarbe", hexColor);
                  }}
                />
              ),
            }}
          />
        </div>
      </div>
    </>
  );
};

export default PracticalDetails;
