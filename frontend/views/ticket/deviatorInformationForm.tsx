"use client";

import { useEffect } from "react";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { updateAnonUser } from "services/ticket/ticketService";
import { SubmitHandler, useForm } from "react-hook-form";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { themeMessages } from "@shared/constants";
import { ITicket } from "@shared/interfaces/ticketInterface";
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
    setValue("email", (ticket?.deviatedCreatorId?.email as string) || "");
    setValue("tel", (ticket?.deviatedCreatorId?.tel as string) || "");
    trigger("email");
    trigger("tel");
  }, [ticket]);

  const onSubmit: SubmitHandler<DeviatorInputs> = async (data) => {
    const inputData = { ...data };
    if (!ticket) return;
    try {
      const res = await updateAnonUser({
        ticketId: ticket?._id,
        anonUserId: ticket?.deviatedCreatorId?._id,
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
            shrink: ticket?.deviatedCreatorId?.email ? true : undefined,
          }}
        />
        <TextInput
          label="Telephone"
          register={register("tel")}
          InputLabelProps={{
            shrink: ticket?.deviatedCreatorId?.tel ? true : undefined,
          }}
        />
        <ButtonPrimary text="Update" type="submit" classes="w-full" />
      </fieldset>
    </form>
  );
}
