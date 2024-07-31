import { FieldValues, useForm } from "react-hook-form";
import { useCallback, useContext, useEffect, useMemo } from "react";
import { ModelProps, PageJsonItem } from "@main/shared/interfaces/cmsInterface";
import { CMSContext } from "context/cms.context";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { themeMessages } from "@main/shared/constants";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";

const PictureModel: React.FC<ModelProps> = ({ closeModel }) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<{ pictureAltTxt: string }>();

  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  const update: PageJsonItem[] = useMemo(() => (CMSState?.pageJson ? [...CMSState.pageJson] : []), [CMSState?.pageJson]);

  useEffect(() => {
    let pictureAltTxt: string = "";
    if (CMSState?.tempElement && Object.keys(CMSState?.tempElement)?.length > 0) {
      pictureAltTxt = (CMSState?.tempElement as PageJsonItem)?.componentObj?.pictureAltTxt || "";
    } else if (typeof CMSState?.clickedEleIndex === "number") {
      pictureAltTxt = update[CMSState.clickedEleIndex]?.componentObj?.pictureAltTxt || "";
    }
    setValue("pictureAltTxt", pictureAltTxt);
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
    [CMSDispatch, CMSState.clickedEleIndex, CMSState?.tempElement, closeModel, update]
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
            <ButtonSecondary type="button" text="Abbrechen" onClick={closeModel} />
            <ButtonPrimary type="button" text="Bestätigen" onClick={handleSubmit(onSubmit)} classes="ml-6" />
          </div>
        </div>
      </div>
    </>
  );
};
export default PictureModel;
