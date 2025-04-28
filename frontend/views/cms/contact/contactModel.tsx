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
 * ContactModel component for handling email updates in a modal.
 *
 * @param {ModelProps} props - Props containing the closeModel function.
 * @returns {JSX.Element} The rendered ContactModel component.
 */
const ContactModel: React.FC<ModelProps> = ({ closeModel }) => {
  // Initialize react-hook-form methods and validation
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<{ email: string }>();

  // Access CMS context state and dispatch
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  // Create a memoized version of the page JSON state
  const update: PageJsonItem[] = useMemo(
    () => (CMSState?.pageJson ? [...CMSState.pageJson] : []),
    [CMSState?.pageJson]
  );

  // Set initial form value based on CMS state
  useEffect(() => {
    let value: string = "";
    if (
      CMSState?.tempElement &&
      Object.keys(CMSState?.tempElement)?.length > 0
    ) {
      value =
        (CMSState?.tempElement as PageJsonItem)?.componentObj?.email || "";
    } else if (typeof CMSState?.clickedEleIndex === "number") {
      value = update[CMSState.clickedEleIndex]?.componentObj?.email || "";
    }
    setValue("email", value);
  }, [CMSState.clickedEleIndex, CMSState?.tempElement, setValue, update]);

  /**
   * Handles form submission by updating the email in the CMS state.
   *
   * @param {FieldValues} data - The form data.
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
              email: data?.email,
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
            email: data?.email,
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
        <TextInput
          name="email"
          label="Email"
          fullWidth
          register={register("email", {
            required: themeMessages?.RequiredField,
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: themeMessages?.EmailValidation,
            },
          })}
          error={!!errors.email}
          onChange={(e) => {
            setValue("email", e?.target?.value, {
              shouldValidate: true,
            });
          }}
        />
      </div>
      {errors?.email && (
        <p className="validationErr text-sm text-colorD91A32">
          {errors?.email?.message as string}
        </p>
      )}
      <div className="pt-6">
        <ButtonSecondary type="button" text="Abbrechen" onClick={closeModel} />
        <ButtonPrimary
          type="button"
          text="Bestätigen"
          onClick={handleSubmit(onSubmit)}
          classes="ml-6"
        />
      </div>
    </>
  );
};

export default ContactModel;
