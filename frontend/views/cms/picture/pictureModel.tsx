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
 * PictureModel component for displaying and editing picture metadata.
 *
 * @param {ModelProps} props - The properties for the PictureModel component.
 * @param {Function} props.closeModel - Function to close the picture model.
 *
 * @returns {JSX.Element} The rendered PictureModel component.
 */
const PictureModel: React.FC<ModelProps> = ({ closeModel }) => {
  // Initialize form methods from react-hook-form
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<{ pictureAltTxt: string }>();

  // Access CMS state and dispatch function from context
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  // Memoized pageJson state to avoid unnecessary re-renders
  const update: PageJsonItem[] = useMemo(
    () => (CMSState?.pageJson ? [...CMSState.pageJson] : []),
    [CMSState?.pageJson]
  );

  // Effect to set the initial value for the form field based on context state
  useEffect(() => {
    let pictureAltTxt: string = "";
    if (
      CMSState?.tempElement &&
      Object.keys(CMSState?.tempElement)?.length > 0
    ) {
      pictureAltTxt =
        (CMSState?.tempElement as PageJsonItem)?.componentObj?.pictureAltTxt ||
        "";
    } else if (typeof CMSState?.clickedEleIndex === "number") {
      pictureAltTxt =
        update[CMSState.clickedEleIndex]?.componentObj?.pictureAltTxt || "";
    }
    setValue("pictureAltTxt", pictureAltTxt);
  }, [CMSState.clickedEleIndex, CMSState?.tempElement, setValue, update]);

  /**
   * Handle form submission and update CMS state with new picture metadata.
   *
   * @param {FieldValues} data - The form data to be processed.
   */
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
          let updateEmail: PageJsonItem = CMSState?.tempElement as PageJsonItem;
          if (updateEmail) {
            updateEmail.componentObj = {
              ...updateEmail.componentObj,
              pictureAltTxt: data?.pictureAltTxt,
            };
            update.splice(clickedEleIndex, 0, updateEmail);
            CMSDispatch({
              type: "PAGE_JSON",
              payload: { pageJson: update },
            });
          }
        } else {
          update[clickedEleIndex].componentObj = {
            ...update[clickedEleIndex].componentObj,
            pictureAltTxt: data?.pictureAltTxt,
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
            name="pictureAltTxt"
            label="Alt Text"
            type="text"
            fullWidth
            register={register("pictureAltTxt", {
              required: themeMessages.RequiredField,
            })}
            error={!!errors.pictureAltTxt}
            errorMessage={errors?.pictureAltTxt?.message as string}
            onChange={(e) => {
              setValue("pictureAltTxt", e?.target?.value, {
                shouldValidate: true,
              });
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

export default PictureModel;
