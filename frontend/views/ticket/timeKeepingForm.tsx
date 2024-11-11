import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { createTicketKeepingService } from "@blueprint/frontend/services/ticket/ticketService";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { themeMessages } from "@shared/constants";
import { ITicket } from "@shared/interfaces/ticketInterface";
import { AxiosError } from "axios";
import { SubmitHandler, useForm } from "react-hook-form";
import { convertToMilliseconds } from "@shared/utils/timeConversion";
import SingleDatePicker from '@blueprint/frontend/components/datePicker/singleDatePicker';
import { useState } from "react";
export default function TimeKeepingForm({
  ticket,
  fetchData,
  setIsTimeKeeping,
}: {
  ticket: ITicket;
  fetchData: () => void;
  setIsTimeKeeping?: (value: boolean) => void;
}) {
  // Initialize react-hook-form methods and validation
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isLoading },
  } = useForm<{ description: string; time: string; date:string }>();
  const [timekeepingDate, setTimekeepingDate] = useState("");
  const formatDateToDMY = (dateString: string | null): string => {
    if (!dateString) return ""; // Handle null date
    const date = new Date(dateString); // Convert the string to a Date object
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-indexed
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };
  const handleDateChange = (value: string | null) => {
    const formattedDate = value || ""; // Ensure the value is always a string
    setTimekeepingDate(formattedDate);
    setValue("date", formattedDate); // Manually set the date value in the form
  };
  const onSubmit: SubmitHandler<{ description: string; time: string, date:string }> = async (
    data
  ) => {
    const inputData: { [key: string]: any } = { ...data };
    inputData.timeMs = convertToMilliseconds(data.time);
    delete inputData.time;

    const formData = new FormData();

    // Append form data fields
    for (const [key, value] of Object.entries(inputData)) {
      formData.append(key, value as string | Blob);
    }

    try {
      const res = await createTicketKeepingService(ticket?._id, inputData);

      if (res.status === 200) {
        toast.custom(<Toast message={themeMessages?.Success} />);
        setIsTimeKeeping?.(false);
        reset();
        fetchData();
        return true;
      } else {
        return false;
      }
    } catch (error: unknown) {
      errorResponseApiHandler(error as AxiosError);
      return false;
    }
  };
  return (
    <form className="p-4" onSubmit={handleSubmit(onSubmit)}>
      <fieldset className="space-y-4" disabled={isLoading}>
        <TextInput
          label="Description"
          multiline
          rows={3}
          register={register("description", {
            required: themeMessages.RequiredField,
          })}
          error={!!errors.description}
          errorMessage={errors?.description?.message as string}
        />
        <TextInput
          label="Zeiterfassung (hh:mm)"
          register={register("time", {
            required: themeMessages.RequiredField,
            pattern: {
              value: /^(?:[0-1]?\d|2[0-3]):[0-5]\d$/, // Regex for hh:mm format
              message: "Time must be in hh:mm format", // Error message if format is invalid
            },
          })}
          errorMessage={errors.time?.message} // Display error message from react-hook-form
        />
        <SingleDatePicker
          value={timekeepingDate}
          onDateChange={handleDateChange}
          customFormat={true}
          reservedDates={[]}
          error={false}
          errorMessage=""
          label="Date"
          tableEdit={false}
          register={register("date", {
            required: themeMessages.RequiredField,
          })}
        />
        <ButtonPrimary text="Add" type="submit" classes="w-full" />
      </fieldset>
    </form>
  );
}
