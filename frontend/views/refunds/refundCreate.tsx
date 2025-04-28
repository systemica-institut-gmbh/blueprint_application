"use client";

import Breadcrumbs from "@blueprint/frontend/components/breadCrumbs/breadCrumbs";
import { SubmitHandler, useForm, Controller } from "react-hook-form";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { AxiosError } from "axios";
import { themeMessages } from "@blueprint/shared/constants";
import { useRouter } from "next/navigation";
import AutocompleteInput from "@blueprint/frontend/components/autoComplete/autocomplete";
import { RefundStatusEnum } from "@blueprint/shared/interfaces/refund/refundInterface";
import { RefundFormValues } from "@blueprint/shared/interfaces/refund/refundInterface";
import { createRefund } from "@blueprint/frontend/services/refunds/refundService";

export default function RefundCreate() {
  const router = useRouter();

  const {
    handleSubmit,
    setValue,
    getValues,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RefundFormValues>({
    defaultValues: {
      status: RefundStatusEnum.PENDING,
      note: "",
    },
  });

  const onSubmit: SubmitHandler<RefundFormValues> = async (data) => {
    try {
      const response = await createRefund(data);
      console.log(response);
      toast.custom(<Toast message={themeMessages?.Success} />);
      router.push("/admin/refunds");
    } catch (error: unknown) {
      errorResponseApiHandler(error as AxiosError, router);
      return false;
    }
  };

  return (
    <>
      <Breadcrumbs breadcrumbs={[{ href: "", text: "Create Refund" }]} />
      <div className="flex items-center justify-between mb-6">
        <p className="font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts">
          Create Refund
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <fieldset className="space-y-4" disabled={isSubmitting}>
          {/* Amount */}
          <div>
            <Controller
              name="amount"
              control={control}
              rules={{ required: true, min: 0 }}
              render={({ field, fieldState: { error } }) => (
                <TextInput
                  {...field}
                  onChange={(e) => field.onChange(+e.target.value)}
                  type="number"
                  label="Amount"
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

          {/* Qonto Transaction ID */}
          <div>
            <Controller
              name="qontoTransactionId"
              control={control}
              rules={{ required: true }}
              render={({ field, fieldState: { error } }) => (
                <TextInput
                  {...field}
                  type="text"
                  label="Qonto Transaction ID"
                  fullWidth
                  error={!!error}
                  errorMessage={error ? error.message : undefined}
                  InputLabelProps={{ shrink: !!field.value }}
                />
              )}
            />
          </div>

          {/* Status */}
          <div>
            <AutocompleteInput
              label="Status"
              value={getValues("status") as unknown as string}
              options={Object.values(RefundStatusEnum).map((status) => ({
                label: status,
                value: status,
              }))}
              onChange={(e, value) => {
                setValue("status", value?.value as RefundStatusEnum);
              }}
            />
          </div>

          {/* Note */}
          <div>
            <Controller
              name="note"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <TextInput
                  {...field}
                  type="text"
                  label="Note"
                  fullWidth
                  multiline
                  rows={4}
                  error={!!error}
                  errorMessage={error ? error.message : undefined}
                  InputLabelProps={{ shrink: !!field.value }}
                />
              )}
            />
          </div>

          <ButtonPrimary text="Create Refund" type="submit" classes="w-full" />
        </fieldset>
      </form>
    </>
  );
}
