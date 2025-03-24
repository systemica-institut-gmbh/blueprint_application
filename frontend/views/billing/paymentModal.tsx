"use client";

import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import Dropdown from "@blueprint/frontend/components/dropdown/dropdown";
import H2 from "@blueprint/frontend/components/h2/h2";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { createInvoice } from "@blueprint/frontend/services/invoice/invoiceService";
import { InvoicePaymentMethodEnum } from "@blueprint/shared/interfaces/invoiceInterface";
import { Box, Modal, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import React, { useState } from "react";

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

interface IPaymentModalProps {
  open: boolean;
  handleClose: () => void;
  parentInvoiceId: string;
  fetchCurrentPlan: () => void;
}

export default function PaymentModal({
  open,
  handleClose,
  parentInvoiceId,
  fetchCurrentPlan,
}: IPaymentModalProps) {
  const [paymentDetails, setPaymentDetails] = useState({
    paid: 0,
    paymentMethod: "",
    note: "",
    reference: "",
  });

  const handleInputChange = (field: string, value: any) => {
    setPaymentDetails((prevDetails) => ({
      ...prevDetails,
      [field]: value,
    }));
  };

  const handlePayment = async () => {
    try {
      const response = await createInvoice({
        ...paymentDetails,
        parentInvoice: parentInvoiceId,
      });
      fetchCurrentPlan();
      handleClose();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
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
        <H2 text="Payment" />
        <div>
          <TextInput
            label="Amount"
            className="my-4 w-full"
            value={paymentDetails.paid}
            onChange={(e) => handleInputChange("paid", +e.target.value)}
          />
        </div>
        <div>
          <Dropdown
            label="Payment Type"
            fullWidth
            value={paymentDetails.paymentMethod}
            onChange={(e) => handleInputChange("paymentMethod", e.target.value)}
            options={[
              {
                label: InvoicePaymentMethodEnum.QONTO,
                value: InvoicePaymentMethodEnum.WIRE_TRANSFER,
              },
              {
                label: InvoicePaymentMethodEnum.QONTO,
                value: InvoicePaymentMethodEnum.QONTO,
              },
            ]}
          />
        </div>
        {paymentDetails.paymentMethod ===
          InvoicePaymentMethodEnum.WIRE_TRANSFER && (
            <div>
              <TextInput
                label="Reference"
                fullWidth
                value={paymentDetails.reference}
                onChange={(e) => handleInputChange("reference", e.target.value)}
                className="mt-4"
              />
            </div>
          )}
        <div>
          <TextInput
            label="Note"
            fullWidth
            multiline
            minRows={3}
            placeholder="Enter note here..."
            value={paymentDetails.note}
            onChange={(e) => handleInputChange("note", e.target.value)}
            className="mt-4"
          />
        </div>
        <div className="mt-4 w-full">
          <ButtonPrimary classes="w-full" onClick={handlePayment}>
            Pay
          </ButtonPrimary>
        </div>
      </Box>
    </Modal>
  );
}
