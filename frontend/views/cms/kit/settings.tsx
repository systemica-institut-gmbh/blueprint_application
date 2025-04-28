"use client";

import React, { useContext, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Breadcrumbs from "@blueprint/frontend/components/breadCrumbs/breadCrumbs";
import { themeMessages } from "@blueprint/shared/constants";
import { PageSettingValues } from "@blueprint/shared/interfaces/cms/cmsInterface";
import { useFormContext } from "@blueprint/frontend/components/hookForm/hookForm";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import Dropdown from "@blueprint/frontend/components/dropdown/dropdown";
import AutoCompleteChip from "@blueprint/frontend/components/autoComplete/autoCompleteChip";
import FileUpload from "@blueprint/frontend/components/fileUpload/fileUpload";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import { CMSContext } from "context/cms.context";

/**
 * The Settings component provides a form for configuring various page settings.
 * It integrates with a form context and CMS context to manage and update settings.
 *
 * @returns {JSX.Element} The rendered Settings component.
 */
const Settings: React.FC = () => {
  const {
    register,
    setValue,
    watch,
    setError,
    clearErrors,
    formState: { errors },
  } = useFormContext();
  const router = useRouter();
  const { pageId } = useParams();
  const [pageType, setPageType] = useState<number | undefined>(undefined);
  const [indexPage, setIndexPage] = useState<string>("");
  const [metaKeywords, setMetakeywords] = useState<string[] | null>(null);
  const [metaFileName, setMetaFileName] = useState<string>("");

  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  // Initializes form values and page settings based on CMS context data.
  useEffect(() => {
    CMSDispatch({
      type: "IS_PAGE_SET_OR_KIT",
      payload: { isPageSetOrKit: true },
    });
    const data = CMSState?.pageSettings as PageSettingValues;
    if (data && data?.page) {
      const keysToSet: (keyof PageSettingValues)[] = [
        "indexPage",
        "metaTitle",
        "structuredData",
        "metaDesc",
        "metaKeywords",
        "page",
        "urlTxt",
        "pageType",
        "metaPicture",
      ];
      keysToSet?.forEach((key) => {
        setValue(key, data[key]);
        if (key === "indexPage" && data[key] !== "") {
          setValue(key, `${data[key]}`);
          setIndexPage(`${data[key]}`);
        }
        if (key === "metaKeywords")
          setMetakeywords(data[key] ? data[key] : null);
        if (key === "pageType") {
          const parsedPageType = parseInt(data[key] as string, 10);
          setPageType(isNaN(parsedPageType) ? undefined : parsedPageType);
        }
        if (key === "metaPicture") {
          const pictureData = data["picture"];
          if (typeof pictureData === "string") {
            const [fileName] = pictureData.split(":");
            setMetaFileName(fileName);
            setValue("metaPicture", fileName);
          }
        }
      });
    }
  }, [CMSDispatch, CMSState?.pageSettings, setValue]);

  // Handles file input changes for the meta picture, including validation.
  const handleMetaPicture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileInput = e.target;
    const file = fileInput.files?.[0];

    // Check if the file has an allowed extension and its size is less than or equal to 1MB
    if (
      file &&
      [
        "image/svg+xml",
        "image/png",
        "image/jpeg",
        "image/jpg",
        "image/webp",
      ].includes(file.type) &&
      file.size <= 1024 * 1024
    ) {
      // Clear any existing error on metaPicture
      clearErrors("metaPicture");
      setMetaFileName(file.name);
      const files = fileInput.files;
      if (files !== null) {
        const fileList = Array.from(files); // Convert FileList to array of Files
        setValue("metaPicture", fileList);
      }
    } else {
      // Set an error on metaPicture
      setError("metaPicture", {
        type: "manual",
        message: themeMessages?.PngSVGImgAllowed,
      });
      fileInput.value = ""; // Clear the file input value on error
      setMetaFileName("");
    }
  };

  return (
    <>
      <Breadcrumbs breadcrumbs={[{ href: "", text: "Seiteneinstellungen" }]} />
      <div className="flex justify-between items-center mb-10">
        <p className="font-bold text-3xl text-color0E0E0E interFonts">
          Seiteneinstellungen
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="md:col-span-1">
          <Dropdown
            label="Index*"
            fullWidth
            select={true}
            SelectProps={{
              native: false,
              renderValue: (selected) => (selected === "true" ? "Ja" : "Nein"),
            }}
            register={register("indexPage", {
              required: themeMessages?.RequiredField,
            })}
            value={
              indexPage === "true"
                ? "true"
                : indexPage === "false"
                  ? "false"
                  : ""
            }
            error={!!errors.indexPage}
            errorMessage={errors?.indexPage?.message as string}
            onChange={(e) => {
              const newIndexPage = e?.target?.value || ""; // default to an empty string if undefined
              setIndexPage(newIndexPage);
              setValue("indexPage", newIndexPage, {
                shouldValidate: true,
              });

              CMSDispatch({
                type: "PAGE_SETTINGS",
                payload: {
                  pageSettings: {
                    ...CMSState?.pageSettings,
                    indexPage: newIndexPage,
                  },
                },
              });
            }}
            InputLabelProps={{
              shrink: pageId ? true : watch("indexPage") ? true : undefined,
            }}
            options={[
              { label: "Ja", value: "true" },
              { label: "Nein", value: "false" },
            ]}
          />
        </div>
        <div className="md:col-span-1">
          <TextInput
            type="text"
            label="Meta Tag"
            fullWidth
            multiline
            register={register("metaTitle")}
            error={!!errors.metaTitle}
            errorMessage={errors?.metaTitle?.message as string}
            onChange={(e) =>
              setValue("metaTitle", e?.target?.value, {
                shouldValidate: true,
              })
            }
            InputLabelProps={{
              shrink: pageId ? true : watch("metaTitle") ? true : undefined,
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        <div className="md:col-span-1">
          <TextInput
            label="Structured Data"
            fullWidth
            multiline
            minRows={6}
            placeholder={JSON.stringify(
              {
                "@context": "https://schema.org/",
                "@type": "cms",
                name: process?.env?.NEXT_PUBLIC_APP_NAME,
                description: process?.env?.NEXT_PUBLIC_APP_NAME,
              },
              null,
              2
            )}
            register={register("structuredData", {
              validate: (value) => {
                if (value) {
                  try {
                    JSON.parse(value);
                    return true; // Valid JSON
                  } catch (error) {
                    return themeMessages?.InvalidJSON; // Invalid JSON
                  }
                } else {
                  return true;
                }
              },
            })}
            error={!!errors.structuredData}
            errorMessage={errors?.structuredData?.message as string}
            onChange={(e) =>
              setValue("structuredData", e?.target?.value, {
                shouldValidate: true,
              })
            }
            InputLabelProps={{
              shrink: pageId
                ? true
                : watch("structuredData")
                  ? true
                  : undefined,
            }}
          />
        </div>
        <div className="md:col-span-1">
          <TextInput
            type="text"
            label="Meta Description Tag"
            fullWidth
            multiline
            minRows={6}
            register={register("metaDesc")}
            error={!!errors.metaDesc}
            errorMessage={errors?.metaDesc?.message as string}
            onChange={(e) =>
              setValue("metaDesc", e?.target?.value, {
                shouldValidate: true,
              })
            }
            InputLabelProps={{
              shrink: pageId ? true : watch("metaDesc") ? true : undefined,
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 mt-4">
        <div className="md:col-span-1">
          <AutoCompleteChip
            label="Meta Keywords"
            name="metaKeywords"
            options={[]}
            value={metaKeywords || []}
            onChange={(_, newInputValue) => {
              setValue("metaKeywords", newInputValue, {
                shouldValidate: true,
              });
              setMetakeywords(newInputValue ? newInputValue : []);
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        <div className="md:col-span-1">
          <TextInput
            type="text"
            label="H1*"
            fullWidth
            register={register("page", {
              required: themeMessages?.RequiredField,
            })}
            error={!!errors.page}
            errorMessage={errors?.page?.message as string}
            onChange={(e) =>
              setValue("page", e?.target?.value, {
                shouldValidate: true,
              })
            }
            InputLabelProps={{
              shrink: pageId ? true : watch("page") ? true : undefined,
            }}
            multiline
          />
        </div>
        <div className="md:col-span-1">
          <TextInput
            type="text"
            label="URL*"
            fullWidth
            register={register("urlTxt", {
              required: themeMessages?.RequiredField,
            })}
            error={!!errors.urlTxt}
            errorMessage={errors?.urlTxt?.message as string}
            onChange={(e) =>
              setValue("urlTxt", e?.target?.value, {
                shouldValidate: true,
              })
            }
            InputLabelProps={{
              shrink: pageId ? true : watch("urlTxt") ? true : undefined,
            }}
            multiline
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        <div className="md:col-span-1">
          <Dropdown
            label="Page Type*"
            fullWidth
            select={true}
            SelectProps={{
              native: false,
              renderValue: (selected) => {
                switch (selected) {
                  case 1:
                    return "Normal";
                  case 2:
                    return "Hilfe";
                  case 3:
                    return "Blog";
                  default:
                    return undefined;
                }
              },
            }}
            register={register("pageType", {
              required: themeMessages?.RequiredField,
            })}
            error={!!errors.pageType}
            errorMessage={errors?.pageType?.message as string}
            onChange={(e) => {
              const selectedValue = parseInt(e?.target?.value, 10);
              setPageType(selectedValue);
              setValue(`pageType`, selectedValue, {
                shouldValidate: true,
              });
            }}
            InputLabelProps={{
              shrink: pageId ? true : watch("pageType") ? true : undefined,
            }}
            options={[
              { label: "Normal", value: 1 },
              { label: "Hilfe", value: 2 },
              { label: "Blog", value: 3 },
            ]}
            value={pageType || undefined}
          />
        </div>
        <div className="md:col-span-1">
          <FileUpload
            label="Meta Picture"
            register={register("metaPicture")}
            errorMessage={errors?.metaPicture?.message as string}
            onChange={handleMetaPicture}
            selectedFileName={metaFileName}
          />
        </div>
      </div>

      <div className="pt-8 grid grid-cols-12">
        <div className="col-span-6 text-left">
          <ButtonSecondary
            type="button"
            text="Zurück"
            classes="w-28"
            onClick={() => {
              router.back();
              CMSDispatch({
                type: "REMOVE_PAGE_DATA",
              });
            }}
          />
        </div>
        <div className="col-span-6 text-right">
          <ButtonPrimary type="submit" text="Bestätigen" classes="w-28" />
        </div>
      </div>
    </>
  );
};
export default Settings;
