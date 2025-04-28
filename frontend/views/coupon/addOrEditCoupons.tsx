"use client";

import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { Controller, useForm } from "react-hook-form";
import Breadcrumbs from "@blueprint/frontend/components/breadCrumbs/breadCrumbs";
import CustomSwitch from "@blueprint/frontend/components/switch/switch";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import {
  updateCouponService,
  createCouponService,
  getCouponById,
} from "@blueprint/frontend/services/coupon/couponService";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { AxiosError } from "axios";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ICoupon } from "@blueprint/shared/interfaces/coupon/couponInterface";
import { IProduct } from "@blueprint/shared/interfaces/product/productInterface";
import { getProducts } from "@blueprint/frontend/services/product/productService";
import AutocompleteInput from "@blueprint/frontend/components/autoComplete/autocomplete";
import SingleDatePicker from "@blueprint/frontend/components/datePicker/singleDatePicker";
import { themeMessages } from "@blueprint/shared/constants";
import { getAllUsers } from "@blueprint/frontend/services/user/userService";

const AddOrEditCoupons = () => {
  const { id } = useParams();
  const [products, setProducts] = useState<(IProduct & { _id: string })[]>([]);
  const [users, setUsers] = useState<
    {
      _id: string;
      email: string;
      userDetails: { title: string; firstName: string; lastName: string };
    }[]
  >([]);
  const [expireDate, setExpireDate] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    trigger,
    clearErrors,
    setError,
    reset,
    control,
    formState: { errors, isLoading },
  } = useForm<ICoupon>({
    defaultValues: {
      name: "",
      code: "",
      maxUsages: 0,
      discount: 0,
      status: false,
    },
  });

  const router = useRouter();
  // const { id } = router.query as { id: string };

  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        const response = await getCouponById(id);
        const data = response.data.data;
        reset(data);
      } catch (error) {
        errorResponseApiHandler(error as AxiosError, router);
      }
    })();
  }, [id, reset]);

  const fetchAllProducts = async () => {
    try {
      const response = await getProducts();
      setProducts(response.data.data.products);
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    }
  };

  const fetchAllUsers = async () => {
    try {
      const response = await getAllUsers("true");
      setUsers(response.data.data?.users);
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        await Promise.all([fetchAllProducts(), fetchAllUsers()]);
      } catch (error) {
        errorResponseApiHandler(error as AxiosError, router);
      }
    };
    fetchData();
  }, []);

  const onSubmit = handleSubmit(async (data) => {
    try {
      if (data?.discount! > 100) {
        setError("discount", {
          type: "manual",
          message: "Discount cannot be more than 100%",
        });
        return;
      }

      const res = id
        ? await updateCouponService(id, data)
        : await createCouponService(data);

      if (res.status === 201 || res.status === 200) {
        toast.custom(<Toast message={themeMessages?.Success} />);
        clearErrors();
        reset();
        router.push("/app/coupons");
      }
    } catch (error: unknown) {
      errorResponseApiHandler(error as AxiosError, router);
    }
  });

  return (
    <>
      <Breadcrumbs
        breadcrumbs={[{ href: "", text: `${id ? "Edit" : "Add"} Coupon` }]}
      />
      <div className="flex justify-between items-center mb-10">
        <p className="font-bold text-3xl text-color0E0E0E interFonts">
          {id ? "Edit" : "Add"} Coupon
        </p>
      </div>
      <form onSubmit={onSubmit}>
        <fieldset className="space-y-4" disabled={isLoading}>
          <div className="grid grid-cols-2 gap-4">
            <Controller
              name="name"
              control={control}
              rules={{ required: true, minLength: 3 }}
              render={({ field, fieldState: { error } }) => (
                <TextInput
                  {...field}
                  type="text"
                  label="Name"
                  fullWidth
                  multiline
                  error={!!error}
                  errorMessage={error?.message as string}
                  InputLabelProps={{ shrink: !!field.value }}
                />
              )}
            />
            <Controller
              name="code"
              control={control}
              rules={{ required: true, minLength: 3 }}
              render={({ field, fieldState: { error } }) => (
                <TextInput
                  {...field}
                  type="text"
                  label="Code"
                  fullWidth
                  multiline
                  error={!!error}
                  errorMessage={error?.message as string}
                  InputLabelProps={{ shrink: !!field.value }}
                />
              )}
            />
            {products?.length > 0 && (
              <AutocompleteInput
                label="Product"
                value={getValues("products") as unknown as string}
                options={products?.map((product) => ({
                  label: product?.name,
                  value: product?._id,
                }))}
                onChange={(e, value) => {
                  setValue("products", value?.value);
                }}
              />
            )}
            {users?.length > 0 && (
              <AutocompleteInput
                label="User"
                value={getValues("users") as unknown as string}
                options={users?.map((user) => {
                  let label = "";
                  if (user?.userDetails?.title)
                    label += user?.userDetails?.title + " ";
                  if (user?.userDetails?.firstName)
                    label += user?.userDetails?.firstName + " ";
                  if (user?.userDetails?.lastName)
                    label += user?.userDetails?.lastName + " ";

                  if (!label) label = user?.email;

                  return {
                    label,
                    value: user?._id,
                  };
                })}
                onChange={(e, value) => {
                  setValue("users", value?.value);
                }}
              />
            )}
          </div>
          <div className="flex gap-4 flex-wrap">
            <div>
              <Controller
                name="maxUsages"
                control={control}
                rules={{ required: true, minLength: 3 }}
                render={({ field, fieldState: { error } }) => (
                  <TextInput
                    {...field}
                    onChange={(e) => field.onChange(+e.target.value)}
                    type="text"
                    label="Max Usages"
                    fullWidth
                    multiline
                    error={!!error}
                    errorMessage={error?.message as string}
                    InputLabelProps={{
                      shrink: !!field.value || field.value === 0,
                    }}
                  />
                )}
              />
            </div>
            <div>
              <Controller
                name="discount"
                control={control}
                rules={{ required: true, minLength: 3, min: 0, max: 100 }}
                render={({ field, fieldState: { error } }) => (
                  <TextInput
                    {...field}
                    onChange={(e) => field.onChange(+e.target.value)}
                    type="text"
                    label="Discount (%)"
                    fullWidth
                    multiline
                    error={!!error}
                    errorMessage={error?.message as string}
                    InputLabelProps={{
                      shrink: !!field.value || field.value === 0,
                    }}
                  />
                )}
              />
            </div>
            <div>
              <SingleDatePicker
                label="Expire Date"
                value={expireDate}
                register={register("expireAt")}
                error={!!errors.expireAt}
                errorMessage={errors?.expireAt?.message}
                onDateChange={(e) => setExpireDate(e)}
              />
            </div>
          </div>

          <div className="flex gap-x-2 items-center">
            <CustomSwitch
              {...register("status")}
              className=""
              title="status"
              checked={getValues("status") || false}
              onChange={(e) => {
                setValue("status", e.target.checked);
                trigger("status");
              }}
            />
            <span>Status</span>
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

export default AddOrEditCoupons;
