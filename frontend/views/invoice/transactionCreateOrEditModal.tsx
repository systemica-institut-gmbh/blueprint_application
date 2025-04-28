"use client";

import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import Dropdown from "@blueprint/frontend/components/dropdown/dropdown";
import H2 from "@blueprint/frontend/components/h2/h2";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { Box, Modal, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import React, { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import CustomSwitch from "@blueprint/frontend/components/switch/switch";
import axiosInstance from "@blueprint/frontend/utils/axiosInstance";
import { TransactionStatusEnum } from "@blueprint/shared/interfaces/transaction/transactionInterface";
import { PaymentMethodEnum } from "@blueprint/shared/interfaces/billingProfile/billingProfileInterface";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 500,
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
};

interface ITransactionModalProps {
  open: boolean;
  handleClose: () => void;
  invoiceId: string;
  onSuccess?: () => void;
  transaction?: any;
}

interface ITransactionForm {
  invoice: string;
  amount: number;
  paymentMethod: string;
  status: string;
  note: string;
}

export default function TransactionCreateOrEditModal({
  open,
  handleClose,
  invoiceId,
  onSuccess,
  transaction,
}: ITransactionModalProps) {
  const isEdit = !!transaction;

  const {
    control,
    handleSubmit,
    watch,
    register,
    getValues,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<ITransactionForm>({
    defaultValues: {
      amount: transaction?.amount || 0,
      paymentMethod: transaction?.paymentMethod || "",
      status: transaction?.status || TransactionStatusEnum.PENDING,
      note: transaction?.note || "",
    },
  });

  const onSubmit = async (data: ITransactionForm) => {
    try {
      const response = await axiosInstance.post("/transactions", data);
      console.log(response);

      if (onSuccess) {
        onSuccess();
        handleClose();
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    console.log(transaction);
    setValue("invoice", invoiceId);
  }, [transaction]);

  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="transaction-modal-title"
      aria-describedby="transaction-modal-description"
    >
      <Box
        sx={style}
        className="border border-PrimaryBtnColor space-y-2 relative"
      >
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
          }}
        >
          <CloseIcon />
        </IconButton>
        <H2 text={isEdit ? "Edit Transaction" : "Create Transaction"} />

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Controller
              name="amount"
              control={control}
              rules={{ required: "Amount is required" }}
              render={({ field }) => (
                <TextInput
                  label="Amount"
                  className="my-4 w-full"
                  error={!!errors.amount?.message}
                  {...field}
                  onChange={(e) => field.onChange(+e.target.value)}
                />
              )}
            />
          </div>

          <div>
            <Controller
              name="paymentMethod"
              control={control}
              rules={{ required: "Payment method is required" }}
              render={({ field }) => (
                <Dropdown
                  label="Payment Type"
                  fullWidth
                  error={!!errors.paymentMethod?.message}
                  {...field}
                  options={Object.values(PaymentMethodEnum).map((type) => ({
                    label: type,
                    value: type,
                  }))}
                />
              )}
            />
          </div>

          <div>
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <Dropdown
                  label="Status"
                  fullWidth
                  {...field}
                  options={Object.values(TransactionStatusEnum).map(
                    (status) => ({
                      label: status,
                      value: status,
                    })
                  )}
                />
              )}
            />
          </div>

          <div>
            <Controller
              name="note"
              control={control}
              render={({ field }) => (
                <TextInput
                  multiline
                  rows={3}
                  label="Note"
                  className="my-4 w-full"
                  error={!!errors.note?.message}
                  {...field}
                  onChange={(e) => field.onChange(+e.target.value)}
                />
              )}
            />
          </div>

          <div className="w-full">
            <ButtonPrimary classes="w-full" type="submit">
              {isEdit ? "Update" : "Create"}
            </ButtonPrimary>
          </div>
        </form>
      </Box>
    </Modal>
  );
}
