"use client";

import React, { useState, useEffect } from "react";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { Box, Modal, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import H2 from "@blueprint/frontend/components/h2/h2";
import AutocompleteInput from "@blueprint/frontend/components/autoComplete/autocomplete";
import { ProductTypeEnum } from "@blueprint/shared/interfaces/product/productInterface";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { getAllUsers } from "@blueprint/frontend/services/user/userService";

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

interface IReferralModalProps {
  open: boolean;
  handleClose: () => void;
  productId: string;
  productType: ProductTypeEnum;
  onSuccess?: () => void;
}

export default function ReferralModal({
  open,
  handleClose,
  productId,
  onSuccess,
}: IReferralModalProps) {
  const router = useRouter();
  const [selectedUserEmail, setSelectedUserEmail] = useState<{
    value: string;
    label: string;
  }>({ value: "", label: "" });
  const [users, setUsers] = useState<
    {
      _id: string;
      email: string;
      userDetails: { title: string; firstName: string; lastName: string };
    }[]
  >([]);

  useEffect(() => {
    const fetchAllUsers = async () => {
      try {
        const response = await getAllUsers();
        setUsers(response.data.data?.users);
      } catch (error) {
        errorResponseApiHandler(error as AxiosError, router);
      }
    };
    fetchAllUsers();
  }, []);

  const handleInputChange = (value: any) => {
    setSelectedUserEmail({ value, label: value });
  };

  const handleSubmit = async () => {
    try {
      console.log("object");
      handleClose();
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    }
  };
  console.log(selectedUserEmail);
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
        <H2 text="Referral" />

        <div className="my-4">
          {users?.length > 0 && (
            <AutocompleteInput
              label="Referred By"
              value={selectedUserEmail.value}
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
                handleInputChange(value ? value : "");
              }}
            />
          )}
        </div>

        <div className="mt-4 w-full">
          <ButtonPrimary classes="w-full" onClick={handleSubmit}>
            Submit
          </ButtonPrimary>
        </div>
      </Box>
    </Modal>
  );
}
