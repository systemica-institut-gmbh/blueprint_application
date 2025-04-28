"use client";

import { useCallback, useContext, useEffect, useMemo } from "react";
import { FieldValues, useForm } from "react-hook-form";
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
 * `WidgetModel` component provides a form for editing the embed code of a widget.
 *
 * @param {ModelProps} props - The properties passed to the component.
 * @param {function} props.closeModel - Function to close the model dialog.
 */
const WidgetModel: React.FC<ModelProps> = ({ closeModel }) => {
  // Initialize form methods from react-hook-form
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<{ code: string }>();

  // Access CMS state and dispatch function from context
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  // Create a memoized copy of the pageJson for updates
  const update: PageJsonItem[] = useMemo(
    () => (CMSState?.pageJson ? [...CMSState.pageJson] : []),
    [CMSState?.pageJson]
  );

  useEffect(() => {
    let value: string = "";
    // Set value from tempElement if available, otherwise from clickedEleIndex
    if (
      CMSState?.tempElement &&
      Object.keys(CMSState?.tempElement)?.length > 0
    ) {
      value = (CMSState?.tempElement as PageJsonItem)?.componentObj?.code || "";
    } else if (typeof CMSState?.clickedEleIndex === "number") {
      value = update[CMSState.clickedEleIndex]?.componentObj?.code || "";
    }
    setValue("code", value);
  }, [CMSState.clickedEleIndex, CMSState?.tempElement, setValue, update]);

  const onSubmit = useCallback(
    (data: FieldValues) => {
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
              code: data?.code,
            };
            update.splice(clickedEleIndex, 0, updateLink);
            CMSDispatch({
              type: "PAGE_JSON",
              payload: { pageJson: update },
            });
          }
        } else {
          update[clickedEleIndex].componentObj = {
            ...update[clickedEleIndex].componentObj,
            code: data?.code,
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
          {/* Text input for embed code */}
          <TextInput
            name="code"
            label="Embed Code"
            fullWidth
            register={register("code", {
              required: themeMessages.RequiredField,
            })}
            error={!!errors.code}
            errorMessage={errors?.code?.message as string}
            onChange={(e) => {
              setValue("code", e?.target?.value, {
                shouldValidate: true,
              });
            }}
            multiline
            minRows={15}
            maxRows={30}
          />
        </div>
      </div>

      <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="md:col-span-1">
          <div className="pt-6">
            {/* Buttons for canceling or confirming the form */}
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

export default WidgetModel;
