"use client";

import { useCallback, useContext, useEffect, useMemo } from "react";
import { FieldValues, useForm } from "react-hook-form";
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
 * LinkBoxModel component for editing link details in a modal.
 *
 * @param {ModelProps} props - The properties for the LinkBoxModel component.
 * @param {Function} props.closeModel - Function to close the modal.
 *
 * @returns {JSX.Element} The rendered LinkBoxModel component.
 */
const LinkBoxModel: React.FC<ModelProps> = ({ closeModel }) => {
  // React Hook Form methods for handling form state and validation.
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<{ link: string }>();

  // CMS context containing state and dispatch functions.
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  // Memoized array for updating page JSON.
  const update: PageJsonItem[] = useMemo(
    () => (CMSState?.pageJson ? [...CMSState.pageJson] : []),
    [CMSState.pageJson]
  );

  // Memoized array of components to update.
  const updateComponentArr = useMemo(() => {
    const clickedEleIndex = CMSState?.clickedEleIndex;

    if (clickedEleIndex !== null && clickedEleIndex !== undefined) {
      return (update[clickedEleIndex] as PageJsonItem)?.componentArr || [];
    }

    return [];
  }, [CMSState?.clickedEleIndex, update]);

  // Sets initial form values when the component mounts or the selected element changes.
  useEffect(() => {
    if (
      typeof CMSState?.clickedEleIndex === "number" &&
      typeof CMSState?.clickedArrEleIndex === "number"
    ) {
      const clickedEleIndex = CMSState.clickedEleIndex;
      const clickedArrEleIndex = CMSState.clickedArrEleIndex;

      setValue(
        "link",
        update[clickedEleIndex]?.componentArr?.[clickedArrEleIndex]?.link || ""
      );
    }
  }, [CMSState.clickedArrEleIndex, CMSState.clickedEleIndex, setValue, update]);

  // Handles form submission, updating the component array and dispatching changes.
  const onSubmit = useCallback(
    (data: FieldValues) => {
      if (
        CMSState.clickedEleIndex !== null &&
        CMSState.clickedEleIndex !== undefined
      ) {
        const clickedArrEleIndex: number = CMSState.clickedArrEleIndex || 0;

        updateComponentArr[clickedArrEleIndex] = {
          ...updateComponentArr[clickedArrEleIndex],
          link: data?.link,
        };
        update[CMSState.clickedEleIndex] = {
          ...update[CMSState.clickedEleIndex],
          componentArr: updateComponentArr,
        };
        CMSDispatch({
          type: "PAGE_JSON",
          payload: { pageJson: update },
        });

        closeModel && closeModel();
      }
    },
    [
      CMSDispatch,
      CMSState.clickedArrEleIndex,
      CMSState.clickedEleIndex,
      closeModel,
      update,
      updateComponentArr,
    ]
  );

  return (
    <>
      <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="md:col-span-1">
          <TextInput
            name="link"
            label="Link"
            multiline
            fullWidth
            register={register("link", {
              required: themeMessages?.RequiredField,
              pattern: {
                value:
                  /^(?!https?:\/\/|www\.)(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(?:\/\S*)?$/,
                message: themeMessages?.LinkValidation,
              },
            })}
            error={!!errors.link}
            errorMessage={errors?.link?.message as string}
            onChange={(e) => {
              setValue("link", e?.target?.value, {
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

export default LinkBoxModel;
