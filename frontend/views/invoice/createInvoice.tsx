"use client";

import React, { useEffect, useState } from "react";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { themeMessages } from "@shared/constants";
import { ICreateInvoice } from "@blueprint/shared/interfaces/invoice/invoiceInterface";
import { IProduct } from "@blueprint/shared/interfaces/product/productInterface";
import { getProducts } from "@blueprint/frontend/services/product/productService";
import { getAllUsers } from "@blueprint/frontend/services/user/userService";
import { InvoiceStatusEnum } from "@blueprint/shared/interfaces/invoice/invoiceInterface";
import { createInvoice } from "@blueprint/frontend/services/invoice/invoiceService";
import AutocompleteInput from "@blueprint/frontend/components/autoComplete/autocomplete";
import { SubmitHandler, useForm, Controller } from "react-hook-form";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import FilterButtonMultiSelect from "@blueprint/frontend/components/filterButtonMultiSelect/filterButtonMultiSelect";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";

export default function CreateInvoice() {
  const [products, setProducts] = useState<(IProduct & { _id: string })[]>([]);
  const [users, setUsers] = useState<{ _id: string; email: string }[]>([]);
  const {
    handleSubmit,
    setValue,
    getValues,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ICreateInvoice>({
    defaultValues: {
      user: "",
      products: [],
      status: InvoiceStatusEnum.PENDING,
      note: "",
    },
  });

  const router = useRouter();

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
    fetchAllProducts();
    fetchAllUsers();
  }, []);

  const onSubmit: SubmitHandler<ICreateInvoice> = async (data) => {
    try {
      const res = await createInvoice(data as ICreateInvoice);
      if (res.status === 201) {
        toast.custom(<Toast message={themeMessages?.Success} />);
        reset();
        router.push("/app/invoices");
      }
    } catch (error: unknown) {
      errorResponseApiHandler(error as AxiosError, router);
    }
  };

  return (
    <div>
      <Breadcrumbs breadcrumbs={[{ href: "create", text: "Create" }]} />
      <div className="flex justify-between items-center mb-10">
        <p className="font-bold text-3xl text-color0E0E0E interFonts">
          Create Invoice
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <fieldset className="space-y-4" disabled={isSubmitting}>
          <div className="grid grid-cols-2 gap-4">
            {users?.length > 0 && (
              <AutocompleteInput
                label="User"
                value={
                  users.find((user) => user._id === getValues("user"))?.email ||
                  ""
                }
                options={users?.map((user) => ({
                  label: user?.email,
                  value: user?._id,
                }))}
                onChange={(e, value) => {
                  setValue("user", value?.value || "");
                }}
              />
            )}
            {products?.length > 0 && (
              <Controller
                name="products"
                control={control}
                render={({ field }) => (
                  <FilterButtonMultiSelect
                    filterDropdownMulti
                    filterDropdownMultiDesignProps={{
                      backgroundColor: "rgba(217, 26, 50, 0.1)",
                      textColor: themeColors.colorD91A32,
                    }}
                    sx={{
                      "& .MuiOutlinedInput-notchedOutline": {
                        border: "none !important",
                      },
                    }}
                    label="Products"
                    value={field.value}
                    onChange={(e) => {
                      const { value } = e.target;
                      field.onChange(Array.isArray(value) ? value : [value]);
                    }}
                    options={products?.map((product) => ({
                      label: product.name,
                      value: product._id,
                    }))}
                  />
                )}
              />
            )}

            <AutocompleteInput
              label="Status"
              value={getValues("status")}
              options={Object.values(InvoiceStatusEnum).map((status) => ({
                label: status,
                value: status,
              }))}
              onChange={(e, value) => {
                setValue("status", value?.value);
              }}
            />
          </div>
          <Controller
            name="note"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <TextInput
                {...field}
                onChange={(e) => field.onChange(e.target.value)}
                type="text"
                label="Note"
                fullWidth
                multiline
                rows={4}
                error={!!error}
                errorMessage={error ? error.message : undefined}
              />
            )}
          />

          <ButtonPrimary text="Create Invoice" type="submit" classes="w-full" />
        </fieldset>
      </form>
    </div>
  );
}
