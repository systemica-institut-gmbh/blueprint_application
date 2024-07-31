import { FieldValues, useForm } from "react-hook-form";
import { useCallback, useContext, useEffect, useMemo } from "react";
import { ModelProps, PageJsonItem } from "@main/shared/interfaces/cmsInterface";
import { CMSContext } from "context/cms.context";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { themeMessages } from "@main/shared/constants";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";

const WidgetModel: React.FC<ModelProps> = ({ closeModel }) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<{ code: string }>();

  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  const update: PageJsonItem[] = useMemo(() => (CMSState?.pageJson ? [...CMSState.pageJson] : []), [CMSState?.pageJson]);

  useEffect(() => {
    let value: string = "";
    if (CMSState?.tempElement && Object.keys(CMSState?.tempElement)?.length > 0) {
      value = (CMSState?.tempElement as PageJsonItem)?.componentObj?.code || "";
    } else if (typeof CMSState?.clickedEleIndex === "number") {
      value = update[CMSState.clickedEleIndex]?.componentObj?.code || "";
    }
    setValue("code", value);
  }, [CMSState.clickedEleIndex, CMSState?.tempElement, setValue, update]);

  const onSubmit = useCallback(
    (data: FieldValues) => {
      if (CMSState.clickedEleIndex !== null && CMSState.clickedEleIndex !== undefined) {
        const clickedEleIndex: number = CMSState.clickedEleIndex;
        if (CMSState?.tempElement && Object.keys(CMSState?.tempElement)?.length > 0) {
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
    [CMSDispatch, CMSState.clickedEleIndex, CMSState?.tempElement, closeModel, update]
  );

  return (
    <>
      <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="md:col-span-1">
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
            <ButtonSecondary type="button" text="Abbrechen" onClick={closeModel} />
            <ButtonPrimary type="button" text="Bestätigen" onClick={handleSubmit(onSubmit)} classes="ml-6" />
          </div>
        </div>
      </div>
    </>
  );
};
export default WidgetModel;
