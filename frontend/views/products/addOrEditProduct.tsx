"use client";

import { useEffect } from "react";
import { AxiosError } from "axios";
import { useParams, useRouter } from "next/navigation";
import { SubmitHandler, useForm } from "react-hook-form";
import AppBreadcrumbs from "components/breadCrumbs/breadCrumbs";
import { ProductFormValues } from "@blueprint/shared/interfaces/productInterface";
import { themeMessages } from "@blueprint/shared/constants";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import CustomSwitch from "@blueprint/frontend/components/switch/switch";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import {
  createProductService,
  updateProductService,
  getProduct,
} from "@blueprint/frontend/services/product/productService";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";

const AddOrEditProduct: React.FC = () => {
  // Initialize react-hook-form methods and validation
  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    trigger,
    clearErrors,
    setError,
    reset,
    formState: { errors, isLoading },
  } = useForm<ProductFormValues>();

  const router = useRouter();
  // Fetch product details if id is provided
  const { id } = useParams();
  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        const response = await getProduct(id as string);
        const data = response.data.data;
        reset(data);
      } catch (error) {
        errorResponseApiHandler(error as AxiosError, router);
      }
    })();
  }, [id]);

  const onSubmit: SubmitHandler<ProductFormValues> = async (data) => {
    try {
      if (data?.discount > 100) {
        setError("discount", {
          type: "manual",
          message: "Discount cannot be more than 100%",
        });
      }

      const res = id
        ? await updateProductService(id as string, data)
        : await createProductService(data);

      if (res.status === 201 || res.status === 200) {
        toast.custom(<Toast message={themeMessages?.Success} />);
      }
      clearErrors();
      reset();
      router.push("/app/products");
    } catch (error: unknown) {
      errorResponseApiHandler(error as AxiosError, router);
      return false;
    }
  };
  return (
    <>
      <AppBreadcrumbs breadcrumbs={[{ href: "", text: `${id ? "Edit" : "Add"} Product` }]} />
      <div className="flex justify-between items-center mb-10">
        <p className="font-bold text-3xl text-color0E0E0E interFonts">
          {id ? "Edit" : "Add"} Product
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <fieldset className="space-y-4" disabled={isLoading}>
          <TextInput
            type="text"
            label="Name"
            fullWidth
            multiline
            register={register("name", { required: true, minLength: 3 })}
            required
            error={!!errors.name}
            errorMessage={errors?.name?.message as string}
            InputLabelProps={{ shrink: getValues("name")?.length > 0 }}
            onChange={(e) =>
              setValue("name", e?.target?.value, {
                shouldValidate: true,
              })
            }
          />
          <TextInput
            type="text"
            label="Description"
            fullWidth
            multiline
            minRows={3}
            register={register("description", { required: true })}
            required
            error={!!errors.description}
            errorMessage={errors?.description?.message as string}
            InputLabelProps={{ shrink: getValues("description")?.length > 0 }}
            onChange={(e) =>
              setValue("description", e?.target?.value, {
                shouldValidate: true,
              })
            }
          />
          <div className="flex gap-4 flex-wrap">
            <div>
              <TextInput
                type="number"
                label="Price"
                fullWidth
                multiline
                register={register("price", {
                  valueAsNumber: true,
                  required: true,
                })}
                required
                error={!!errors.price}
                errorMessage={errors?.price?.message as string}
                InputLabelProps={{ shrink: true }}
                onChange={(e) =>
                  setValue("price", parseFloat(e?.target?.value) || 0, {
                    shouldValidate: true,
                  })
                }
              />
            </div>
            <div>
              <TextInput
                type="number"
                label="Vat"
                fullWidth
                multiline
                register={register("vat", {
                  valueAsNumber: true,
                })}
                error={!!errors.vat}
                errorMessage={errors?.vat?.message as string}
                InputLabelProps={{ shrink: true }}
                onChange={(e) =>
                  setValue("vat", parseFloat(e?.target?.value) || 0, {
                    shouldValidate: true,
                  })
                }
              />
            </div>
            <div>
              <TextInput
                type="number"
                label="Discount (%)"
                fullWidth
                multiline
                register={register("discount", {
                  valueAsNumber: true,
                })}
                error={!!errors.discount}
                errorMessage={errors?.discount?.message as string}
                InputLabelProps={{ shrink: true }}
                onChange={(e) =>
                  setValue("discount", parseFloat(e?.target?.value) || 0, {
                    shouldValidate: true,
                  })
                }
              />
            </div>
          </div>
          <div className="flex gap-x-2 items-center">
            <CustomSwitch
              {...register("isPublic")}
              title="Public"
              checked={getValues("isPublic")}
              onChange={(e) => {
                setValue("isPublic", e.target.checked);
                trigger("isPublic");
              }}
            />
            <span>Public</span>
          </div>
          <ButtonSecondary
            text={id ? "Update" : "Save"}
            type="submit"
            classes="w-full"
          />
        </fieldset>
      </form>
    </>
  );
};

export default AddOrEditProduct;
