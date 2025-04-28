"use client";

import React from "react";
import { Box, Modal, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import H2 from "@blueprint/frontend/components/h2/h2";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import axiosInstance from "@blueprint/frontend/utils/axiosInstance";
import { ISubscription } from "./billings";
import { ProductTypeEnum } from "@blueprint/shared/interfaces/product/productInterface";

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

interface ICancelInvoiceProps {
  open: boolean;
  handleClose: () => void;
  invoiceId: string;
  cancelCost?: number;
  setCurrentPlans?: React.Dispatch<React.SetStateAction<ISubscription[]>>;
  productType: string;
}

export default function CancelInvoice({
  open,
  handleClose,
  invoiceId,
  cancelCost = 0,
  productType,
}: ICancelInvoiceProps) {
  const handleCancelSubscription = async () => {
    try {
      const response = await axiosInstance.get(`invoices/cancel/${invoiceId}`);
      if (response.status === 200) {
        handleClose();
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="cancel-subscription-modal"
      aria-describedby="cancel-subscription-confirmation"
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
        <H2 text="Cancel Invoice" />
        <div className="mt-4">
          <p className="text-gray-700 mb-4">
            Are you sure you want to cancel your invoice?
          </p>
          {cancelCost > 0 && productType !== ProductTypeEnum.SUMMARY && (
            <p className="text-red-600 mb-4">
              {productType === ProductTypeEnum.ADHOC
                ? "Cancellation fee"
                : "Withdrawal fee"}
              :{" "}
              {Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "EUR",
              }).format(cancelCost)}
            </p>
          )}
          <div className="flex gap-4">
            <ButtonPrimary
              classes="w-full bg-red-600 hover:bg-red-700"
              onClick={handleCancelSubscription}
            >
              Yes
            </ButtonPrimary>
            <ButtonPrimary
              classes="w-full bg-transparent border border-PrimaryBtnColor text-colorD91A32 hover:bg-PrimaryBtnColor hover:text-white"
              onClick={handleClose}
            >
              No
            </ButtonPrimary>
          </div>
        </div>
      </Box>
    </Modal>
  );
}
