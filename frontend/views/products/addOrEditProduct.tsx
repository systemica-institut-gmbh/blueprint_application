import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { SubmitHandler, useForm, Controller } from "react-hook-form";
import { ProductFormValues } from "@blueprint/shared/interfaces/product/productInterface";
import Breadcrumbs from "@blueprint/frontend/components/breadCrumbs/breadCrumbs";
import CustomSwitch from "@blueprint/frontend/components/switch/switch";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import {
  createProductService,
  updateProductService,
  getProduct,
} from "@blueprint/frontend/services/product/productService";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { AxiosError } from "axios";
import { themeMessages } from "@blueprint/shared/constants";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import AutocompleteInput from "@blueprint/frontend/components/autoComplete/autocomplete";
import {
  ProductTypeEnum,
  IFeature,
  IPrice,
} from "@blueprint/shared/interfaces/product/productInterface";
import PricesSection from "./PricesSection";

// Update the IPrice interface to match the FlexiblePrice interface

const AddOrEditProduct = () => {
  // Update initial states to not have default prices
  const [features, setFeatures] = useState<IFeature[]>([
    {
      name: "",
      code: "",
    },
  ]);

  // Remove default values from prices state
  const [prices, setPrices] = useState<IPrice[]>([]);

  // Initialize react-hook-form methods and validation
  const {
    handleSubmit,
    setValue,
    getValues,
    clearErrors,
    setError,
    reset,
    watch,
    control,
    formState: { errors, isLoading },
  } = useForm<
    ProductFormValues & {
      prices?: IPrice[];
      cancellationPeriod?: number;
      cancellationCost?: number;
      withdrawalPeriod?: number;
      withdrawalCost?: number;
    }
  >();

  const router = useRouter();
  // Fetch product details if id is provided
  const { id } = useParams();
  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        const response = await getProduct(id as string);
        const data = response.data.data;
        console.log({ data });

        reset(data);
        // handleMarkdown(data.description);
        setFeatures(data.features);
        setPrices(data.prices || []);
        setValue("type", data.type);
      } catch (error) {
        errorResponseApiHandler(error as AxiosError, router);
      }
    })();
  }, [id]);

  // Watch product type changes
  const productType = watch("type");

  // Update useEffect to handle product type changes
  useEffect(() => {
    if (productType === ProductTypeEnum.SUMMARY) {
      // Clear main prices when switching to SUMMARY type
      setPrices([]);
      setValue("prices", []);

      // Reset features for SUMMARY type
      setFeatures([
        {
          name: "",
          code: "",
          prices: [],
        },
      ]);
      setValue("features", [
        {
          name: "",
          code: "",
          prices: [],
        },
      ]);
    } else {
      // For ADHOC or SUBSCRIPTION types
      // Reset features without prices array
      setFeatures([
        {
          name: "",
          code: "",
        },
      ]);
      setValue("features", [
        {
          name: "",
          code: "",
        },
      ]);

      // Initialize empty prices array
      setPrices([]);
      setValue("prices", []);
    }
  }, [productType, setValue]);

  // Handle form submission
  console.log(errors);
  const onSubmit: SubmitHandler<ProductFormValues> = async (data) => {
    try {
      if (data?.discount && data.discount > 100) {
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
      router.push("/admin/products");
    } catch (error: unknown) {
      errorResponseApiHandler(error as AxiosError, router);
      return false;
    }
  };

  // Handle adding a new feature
  const addFeature = () => {
    setFeatures([
      ...features,
      {
        name: "",
        code: "",
        prices: [],
      },
    ]);
  };

  // Handle removing a feature
  const removeFeature = (index: number) => {
    const newFeatures = features.filter((_, i) => i !== index);
    setFeatures(newFeatures);
  };

  // Handle changing a feature
  const handleFeatureChange = (
    index: number,
    field: keyof IFeature,
    value: string
  ) => {
    const newFeatures = [...features];
    // @ts-expect-error - Dynamic field assignment requires type assertion
    newFeatures[index][field] = value;
    setFeatures(newFeatures);
    setValue("features", newFeatures);
  };

  // Update addPrice function
  const addPrice = () => {
    const newPrice: IPrice = {
      price: null,
      extendedPrice: null,
      discount: null,
      vat: null,
      cycles: null,
      startedAt: null,
    };
    setPrices([...prices, newPrice]);
    setValue("prices", [...prices, newPrice]);
  };

  const removePrice = (index: number) => {
    const newPrices = prices.filter((_, i) => i !== index);
    setPrices(newPrices);
    setValue("prices", newPrices);
  };

  const handlePriceChange = (
    index: number,
    field: keyof IPrice,
    value: number | Date | null | string
  ) => {
    const newPrices = [...prices];
    newPrices[index] = {
      ...newPrices[index],
      [field]: value,
    };
    setPrices(newPrices);
    setValue("prices", newPrices);
  };

  // Update addFeaturePrice function
  const addFeaturePrice = (featureIndex: number) => {
    const newFeatures = [...features];
    if (!newFeatures[featureIndex].prices) {
      newFeatures[featureIndex].prices = [];
    }
    const newPrice: IPrice = {
      price: null,
      extendedPrice: null,
      discount: null,
      vat: null,
      cycles: null,
      startedAt: null,
    };
    newFeatures[featureIndex].prices?.push(newPrice as IPrice);
    setFeatures(newFeatures);
    setValue("features", newFeatures);
  };

  const removeFeaturePrice = (featureIndex: number, priceIndex: number) => {
    const newFeatures = [...features];
    newFeatures[featureIndex].prices = newFeatures[featureIndex].prices?.filter(
      (_, i) => i !== priceIndex
    );
    setFeatures(newFeatures);
    setValue("features", newFeatures);
  };

  const handleFeaturePriceChange = (
    featureIndex: number,
    priceIndex: number,
    field: keyof IPrice,
    value: number | Date | null
  ) => {
    const newFeatures = [...features];
    if (
      newFeatures[featureIndex].prices &&
      newFeatures[featureIndex].prices![priceIndex]
    ) {
      newFeatures[featureIndex].prices![priceIndex] = {
        ...newFeatures[featureIndex].prices![priceIndex],
        [field]: value,
      };
      setFeatures(newFeatures);
      setValue("features", newFeatures);
    }
  };

  return (
    <>
      <Breadcrumbs
        breadcrumbs={[{ href: "", text: `${id ? "Edit" : "Add"} Product` }]}
      />
      <div className="flex justify-between items-center mb-10">
        <p className="font-bold text-3xl text-color0E0E0E interFonts">
          {id ? "Edit" : "Add"} Product
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <fieldset className="space-y-4" disabled={isLoading}>
          {/* Product Type */}
          <div>
            <AutocompleteInput
              label="Product Type"
              value={getValues("type") as unknown as string}
              options={Object.values(ProductTypeEnum).map((type) => ({
                label: type,
                value: type,
              }))}
              onChange={(e, value) => {
                setValue("type", value?.value);
              }}
            />
          </div>

          {/* Name */}
          <Controller
            name="name"
            control={control}
            rules={{ required: true }}
            render={({ field, fieldState: { error } }) => (
              <TextInput
                {...field}
                type="text"
                label="Name"
                fullWidth
                multiline
                error={!!error}
                errorMessage={error ? error.message : undefined}
                InputLabelProps={{ shrink: !!field.value }}
              />
            )}
          />
          {/* Description */}
          <Controller
            name="description"
            control={control}
            rules={{ required: true }}
            render={({ field, fieldState: { error } }) => (
              <TextInput
                {...field}
                type="text"
                label="Description"
                fullWidth
                multiline
                error={!!error}
                errorMessage={error ? error.message : undefined}
                InputLabelProps={{ shrink: !!field.value }}
              />
            )}
          />
          {/* Product Features */}
          <>
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="border border-gray-300 p-4 space-y-4"
                >
                  <div className="flex gap-2">
                    <TextInput
                      type="text"
                      label="Feature Name"
                      value={feature.name}
                      onChange={(e) =>
                        handleFeatureChange(index, "name", e.target.value)
                      }
                      placeholder="Enter feature name"
                    />
                    <TextInput
                      type="text"
                      label="Feature Code"
                      value={feature.code}
                      onChange={(e) =>
                        handleFeatureChange(index, "code", e.target.value)
                      }
                      placeholder="Enter feature code"
                    />
                    {features.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeFeature(index)}
                        className="inline-flex items-center border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5 text-red-500"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    )}
                  </div>

                  {watch("type") === ProductTypeEnum.SUMMARY && (
                    <PricesSection
                      prices={feature.prices || []}
                      onPriceChange={(priceIndex, field, value) =>
                        handleFeaturePriceChange(
                          index,
                          priceIndex,
                          field as keyof IPrice,
                          value as number | Date | null
                        )
                      }
                      onRemovePrice={(priceIndex) =>
                        removeFeaturePrice(index, priceIndex)
                      }
                      onAddPrice={() => addFeaturePrice(index)}
                    />
                  )}
                </div>
              ))}
            </div>
            {/* Add Feature Button */}
            <div className="mt-2 flex justify-end">
              <button
                type="button"
                onClick={addFeature}
                className="inline-flex items-center border border-gray-300 bg-white px-3 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 ml-1 text-gray-700"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                <span className="flex items-center">Add Feature</span>
              </button>
            </div>
          </>

          {/* Prices Section - Only show for ADHOC/SUBSCRIPTION */}
          {watch("type") && watch("type") !== ProductTypeEnum.SUMMARY && (
            <PricesSection
              prices={prices}
              onPriceChange={handlePriceChange}
              onRemovePrice={removePrice}
              onAddPrice={addPrice}
            />
          )}

          <div className="flex gap-4 flex-wrap">
            {/* Cancellation Period */}
            {(watch("type") === ProductTypeEnum.SUBSCRIPTION ||
              watch("type") === ProductTypeEnum.SUMMARY) && (
              <div>
                <Controller
                  name="cancellationPeriod"
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <TextInput
                      {...field}
                      onChange={(e) => field.onChange(+e.target.value)}
                      type="number"
                      label="Cancellation Period"
                      fullWidth
                      multiline
                      error={!!error}
                      errorMessage={error ? error.message : undefined}
                      InputLabelProps={{
                        shrink: !!field.value || field.value === 0,
                      }}
                    />
                  )}
                />
              </div>
            )}

            {/* Cancellation Cost */}
            {(watch("type") === ProductTypeEnum.SUBSCRIPTION ||
              watch("type") === ProductTypeEnum.SUMMARY) && (
              <div>
                <Controller
                  name="cancellationCost"
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <TextInput
                      {...field}
                      onChange={(e) => field.onChange(+e.target.value)}
                      type="number"
                      label="Cancellation Cost"
                      fullWidth
                      multiline
                      error={!!error}
                      errorMessage={error ? error.message : undefined}
                      InputLabelProps={{
                        shrink: !!field.value || field.value === 0,
                      }}
                    />
                  )}
                />
              </div>
            )}

            {/* Withdrawal Period */}
            {watch("type") === ProductTypeEnum.ADHOC && (
              <div>
                <Controller
                  name="withdrawalPeriod"
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <TextInput
                      {...field}
                      onChange={(e) => field.onChange(+e.target.value)}
                      type="number"
                      label="Withdrawal Period"
                      fullWidth
                      multiline
                      error={!!error}
                      errorMessage={error ? error.message : undefined}
                      InputLabelProps={{
                        shrink: !!field.value || field.value === 0,
                      }}
                    />
                  )}
                />
              </div>
            )}
            {/* Withdrawal Cost */}
            {watch("type") === ProductTypeEnum.ADHOC && (
              <div>
                <Controller
                  name="withdrawalCost"
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <TextInput
                      {...field}
                      onChange={(e) => field.onChange(+e.target.value)}
                      type="number"
                      label="Withdrawal Cost"
                      fullWidth
                      multiline
                      error={!!error}
                      errorMessage={error ? error.message : undefined}
                      InputLabelProps={{
                        shrink: !!field.value || field.value === 0,
                      }}
                    />
                  )}
                />
              </div>
            )}
          </div>
          {/* Free Trial Section */}
          <div className="space-y-4">
            <div className="flex gap-x-2 items-center">
              <Controller
                name="isFreeTrialAvailable"
                control={control}
                render={({ field }) => (
                  <>
                    <CustomSwitch
                      {...field}
                      title="isFreeTrialAvailable"
                      checked={field.value || false}
                    />
                    <span>Free Trial</span>
                  </>
                )}
              />
            </div>

            {/* Trial Period - Show only when isFreeTrialAvailable is true */}
            {watch("isFreeTrialAvailable") && (
              <div>
                <Controller
                  name="trialPeriod"
                  control={control}
                  rules={{ min: 0, pattern: /^[0-9]+$/ }}
                  render={({ field, fieldState: { error } }) => (
                    <TextInput
                      {...field}
                      onChange={(e) => field.onChange(+e.target.value)}
                      type="number"
                      label="Free Trial Duration"
                      fullWidth
                      error={!!error}
                      errorMessage={error ? error.message : undefined}
                      InputLabelProps={{
                        shrink: !!field.value || field.value === 0,
                      }}
                    />
                  )}
                />
              </div>
            )}
          </div>

          {/* Status */}
          <div className="flex gap-x-2 items-center">
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <>
                  <CustomSwitch
                    {...field}
                    title="status"
                    checked={field.value || false}
                  />
                  <span>Published</span>
                </>
              )}
            />
          </div>

          <ButtonPrimary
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
