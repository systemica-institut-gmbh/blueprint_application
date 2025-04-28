"use client";

import { useCallback, useContext, useEffect, useMemo } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import { InputAdornment } from "@mui/material";
import {
  ModelProps,
  PageJsonItem,
} from "@blueprint/shared/interfaces/cms/cmsInterface";
import { themeMessages } from "@blueprint/shared/constants";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import { CMSContext } from "context/cms.context";

/**
 * LinkTagModel component provides a form to update or add a link URL.
 *
 * @param {ModelProps} props - The properties for the LinkTagModel component.
 * @param {Function} [props.closeModel] - Function to close the model.
 *
 * @returns {JSX.Element} The rendered LinkTagModel component.
 */
const LinkTagModel: React.FC<ModelProps> = ({ closeModel }) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<{ linkUrl: string }>();

  // Retrieve CMS context state and dispatch
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  // Clone pageJson for updates
  const update: PageJsonItem[] = useMemo(
    () => (CMSState?.pageJson ? [...CMSState.pageJson] : []),
    [CMSState?.pageJson]
  );

  useEffect(() => {
    let value: string = "";

    if (
      CMSState?.tempElement &&
      Object.keys(CMSState?.tempElement)?.length > 0
    ) {
      // Set value from tempElement if available
      value =
        (CMSState?.tempElement as PageJsonItem)?.componentObj?.linkUrl || "";
    } else if (typeof CMSState?.clickedEleIndex === "number") {
      // Set value from clicked element if available
      value = update[CMSState.clickedEleIndex]?.componentObj?.linkUrl || "";
    }

    setValue("linkUrl", value);
  }, [CMSState.clickedEleIndex, CMSState?.tempElement, setValue, update]);

  const onSubmit: SubmitHandler<FieldValues> = useCallback(
    (data) => {
      if (
        CMSState.clickedEleIndex !== null &&
        CMSState.clickedEleIndex !== undefined
      ) {
        const clickedEleIndex: number = CMSState.clickedEleIndex;

        if (
          CMSState?.tempElement &&
          Object.keys(CMSState?.tempElement)?.length > 0
        ) {
          let updateLink: PageJsonItem = CMSState?.tempElement as PageJsonItem;
          if (updateLink) {
            updateLink.componentObj = {
              ...updateLink.componentObj,
              linkUrl: data?.linkUrl,
            };
            update.splice(clickedEleIndex, 0, updateLink);
            CMSDispatch({
              type: "PAGE_JSON",
              payload: { pageJson: update },
            });
          }
        } else {
          // Update the clicked element with the new link URL
          update[clickedEleIndex].componentObj = {
            ...update[clickedEleIndex].componentObj,
            linkUrl: data?.linkUrl,
          };
          CMSDispatch({
            type: "PAGE_JSON",
            payload: { pageJson: update },
          });
        }

        closeModel && closeModel();
      }
    },
    [
      CMSDispatch,
      CMSState.clickedEleIndex,
      CMSState?.tempElement,
      closeModel,
      update,
    ]
  );

  return (
    <>
      <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="md:col-span-1">
          <TextInput
            name="linkUrl"
            label="Link"
            multiline
            fullWidth
            register={register("linkUrl", {
              required: themeMessages?.RequiredField,
              pattern: {
                value:
                  /^(?!https?:\/\/|www\.)(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(?:\/\S*)?$/,
                message: themeMessages?.LinkValidation,
              },
            })}
            error={!!errors.linkUrl}
            errorMessage={errors?.linkUrl?.message as string}
            onChange={(e) => {
              // Update the form value on input change
              setValue("linkUrl", e?.target?.value, {
                shouldValidate: true,
              });
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">https://</InputAdornment>
              ),
            }}
          />
        </div>
      </div>

      <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="md:col-span-1">
          <div className="pt-6">
            <ButtonSecondary
              type="button"
              text="Abbrechen"
              onClick={closeModel}
            />
            <ButtonPrimary
              type="button"
              text="Bestätigen"
              onClick={handleSubmit(onSubmit)}
              classes="ml-6"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default LinkTagModel;
