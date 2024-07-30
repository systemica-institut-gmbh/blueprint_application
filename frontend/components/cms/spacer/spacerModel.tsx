import { FieldValues, useForm } from "react-hook-form";
import { useCallback, useContext, useEffect, useMemo } from "react";
import { ModelProps, PageJsonItem } from "@main/shared/interfaces/cmsInterface";
import { CMSContext } from "context/cms.context";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { themeMessages } from "@main/shared/constants";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";

const SpacerModel: React.FC<ModelProps> = ({ closeModel }) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<{ height: string }>();

  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  const update: PageJsonItem[] = useMemo(() => (CMSState?.pageJson ? [...CMSState.pageJson] : []), [CMSState?.pageJson]);

  useEffect(() => {
    let heightValue: string | number = "";
    if (CMSState?.tempElement && Object.keys(CMSState?.tempElement)?.length > 0) {
      heightValue = (CMSState?.tempElement as PageJsonItem)?.componentObj?.height || "";
    } else if (typeof CMSState?.clickedEleIndex === "number") {
      heightValue = (update[CMSState.clickedEleIndex] as PageJsonItem)?.componentObj?.height || "";
    }
    const heightAsNumber = Number(heightValue);

    setValue("height", heightAsNumber > 0 ? heightAsNumber.toString() : "");
  }, [CMSState.clickedEleIndex, CMSState?.tempElement, setValue, update]);

  const onSubmit = useCallback(
    (data: FieldValues) => {
      if (CMSState.clickedEleIndex !== null && CMSState.clickedEleIndex !== undefined) {
        const clickedEleIndex: number = CMSState.clickedEleIndex;

        if (CMSState?.tempElement && Object.keys(CMSState?.tempElement)?.length > 0) {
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
        closeModel && closeModel();
      }
    },
    [CMSDispatch, CMSState.clickedEleIndex, CMSState?.tempElement, closeModel, update]
  );

  return (
    <>
      <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="md:col-span-1">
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
            <ButtonSecondary type="button" text="Abbrechen" onClick={closeModel} />
            <ButtonPrimary type="button" text="Bestätigen" onClick={handleSubmit(onSubmit)} classes="ml-6" />
          </div>
        </div>
      </div>
    </>
  );
};
export default SpacerModel;
