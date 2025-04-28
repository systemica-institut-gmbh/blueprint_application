"use client";

import { useEffect } from "react";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { SubmitHandler, useForm } from "react-hook-form";
import { updateAnonUser } from "@blueprint/frontend/services/ticket/ticketService";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { themeMessages } from "@blueprint/shared/constants";
import { ITicket } from "@blueprint/shared/interfaces/ticket/ticketInterface";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";

type DeviatorInputs = {
  email: string;
  tel: string;
};

export default function DeviatorInformationForm({
  ticket,
  fetchData,
  setDeviator,
}: {
  ticket: Omit<ITicket, "creatorId"> | null;
  fetchData: () => void;
  setDeviator: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const router = useRouter();
  // Initialize react-hook-form methods and validation
  const {
    register,
    handleSubmit,
    setValue,
    trigger,
    reset,
    formState: { isLoading },
  } = useForm<DeviatorInputs>();

  useEffect(() => {
    if (!ticket) return;
    setValue(
      "email",
      typeof ticket?.deviatedCreatorId === "object" &&
        "email" in ticket.deviatedCreatorId
        ? ticket.deviatedCreatorId.email
        : ""
    );
    setValue(
      "tel",
      typeof ticket?.deviatedCreatorId === "object" &&
        "tel" in ticket.deviatedCreatorId
        ? ticket.deviatedCreatorId.tel
        : ""
    );
    trigger("email");
    trigger("tel");
  }, [ticket]);

  const onSubmit: SubmitHandler<DeviatorInputs> = async (data) => {
    const inputData = { ...data };
    if (!ticket) return;
    try {
      const res = await updateAnonUser({
        ticketId: ticket?._id,
        anonUserId:
          typeof ticket?.deviatedCreatorId === "object" &&
          "_id" in ticket.deviatedCreatorId
            ? ticket.deviatedCreatorId._id
            : "",
        ...inputData,
      });

      if (res.status === 200) {
        // let resData = res?.data?.data;
        toast.custom(<Toast message={themeMessages?.Success} />);
        fetchData();
        reset();
        setDeviator(false);
        return true;
      } else {
        // Return false if response status is not 200
        return false;
      }
    } catch (error: unknown) {
      // Handle API error and redirect
      errorResponseApiHandler(error as AxiosError, router);
      return false;
    }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <fieldset className="space-y-4 px-4 my-4" disabled={isLoading}>
        <TextInput
          label="Email"
          register={register("email")}
          InputLabelProps={{
            shrink:
              typeof ticket?.deviatedCreatorId === "object" &&
              "email" in ticket.deviatedCreatorId
                ? true
                : undefined,
          }}
        />
        <TextInput
          label="Telephone"
          register={register("tel")}
          InputLabelProps={{
            shrink:
              typeof ticket?.deviatedCreatorId === "object" &&
              "tel" in ticket.deviatedCreatorId
                ? true
                : undefined,
          }}
        />
        <ButtonPrimary text="Update" type="submit" classes="w-full" />
      </fieldset>
    </form>
  );
}
