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
 * `SpacerModel` component provides a form to edit the height of a spacer element.
 * It allows users to input a height value and save or cancel the changes.
 *
 * @param {ModelProps} props - The properties passed to the component.
 * @param {function} [props.closeModel] - Function to close the model dialog.
 */
const SpacerModel: React.FC<ModelProps> = ({ closeModel }) => {
  // Initialize form handling with react-hook-form
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<{ height: string }>();

  // Get CMS state and dispatch from context
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  // Memoize the pageJson array to avoid unnecessary recalculations
  const update: PageJsonItem[] = useMemo(
    () => (CMSState?.pageJson ? [...CMSState.pageJson] : []),
    [CMSState?.pageJson]
  );

  // Effect to set the initial value of the height input field based on CMS state
  useEffect(() => {
    let heightValue: string | number = "";
    if (
      CMSState?.tempElement &&
      Object.keys(CMSState?.tempElement)?.length > 0
    ) {
      heightValue =
        (CMSState?.tempElement as PageJsonItem)?.componentObj?.height || "";
    } else if (typeof CMSState?.clickedEleIndex === "number") {
      heightValue =
        (update[CMSState.clickedEleIndex] as PageJsonItem)?.componentObj
          ?.height || "";
    }
    const heightAsNumber = Number(heightValue);

    // Set the height value in the form
    setValue("height", heightAsNumber > 0 ? heightAsNumber.toString() : "");
  }, [CMSState.clickedEleIndex, CMSState?.tempElement, setValue, update]);

  /**
   * Handles form submission to update the spacer height.
   *
   * @param {FieldValues} data - The form data containing the new height value.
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
              height: data?.height,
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
            height: data?.height,
          };
          CMSDispatch({
            type: "PAGE_JSON",
            payload: { pageJson: update },
          });
        }
        closeModel && closeModel(); // Close the model if the closeModel function is provided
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
          {/* Input field for height in pixels */}
          <TextInput
            name="height"
            label="Height in Pixel"
            type="number"
            fullWidth
            register={register("height", {
              required: themeMessages?.RequiredField,
            })}
            error={!!errors.height}
            errorMessage={errors?.height?.message as string}
            onChange={(e) => {
              setValue("height", e?.target?.value, {
                shouldValidate: true,
              });
            }}
          />
        </div>
      </div>
      <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="md:col-span-1">
          <div className="pt-6">
            {/* Cancel and confirm buttons */}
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

export default SpacerModel;
