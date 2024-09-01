import ButtonPrimary from '@blueprint/frontend/components/button/buttonPrimary'
import TextInput from '@blueprint/frontend/components/textInput/textInput'
import Toast, { toast } from '@blueprint/frontend/components/toast/toast';
import { createTicketKeepingService } from '@blueprint/frontend/services/ticket/ticketService';
import { errorResponseApiHandler } from '@blueprint/frontend/utils/errorResponseApiHandler';
import { themeMessages } from '@shared/constants';
import { ITicket } from '@shared/interfaces/ticketinterface';
import { AxiosError } from 'axios';
import { SubmitHandler, useForm } from 'react-hook-form';
import { convertToMilliseconds } from "@shared/utils/timeConversion";
import TimeInput from "@blueprint/frontend/components/timeInput/timeInput";

export default function TimeKeepingForm({ticket, fetchData}: {ticket: ITicket, fetchData: () => void}) {
  // Initialize react-hook-form methods and validation
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isLoading },
  } = useForm<{description: string, time: string}>();

  const onSubmit: SubmitHandler<{description: string, time: string}> = async (data) => {
    const inputData : {[key: string]: any} = { ...data };
    inputData.timeMs = convertToMilliseconds(data.time)
    delete inputData.time
console.log(inputData);

    const formData = new FormData();

    // Append form data fields
    for (const [key, value] of Object.entries(inputData)) {
      formData.append(key, value as string | Blob);
    }

    try {
      const res = await createTicketKeepingService(ticket?._id, inputData);

      if (res.status === 200) {
        // let resData = res?.data?.data;
        toast.custom(<Toast message={themeMessages?.Success} />);
        reset();
        fetchData();
        return true;
      } else {
        // Return false if response status is not 200
        return false;
      }
    } catch (error: unknown) {
      // Handle API error and redirect
      errorResponseApiHandler(error as AxiosError);
      return false;
    }
  };
  return (
    <form className="p-4" onSubmit={handleSubmit(onSubmit)}>
        <fieldset className="space-y-4" disabled={isLoading}>
            <TextInput
                label='Description'
                multiline
                rows={3}
                register={register("description", {
                  required: themeMessages.RequiredField,
                })}
                error={!!errors.description}
                errorMessage={errors?.description?.message as string}
              />
            {/*<TextInput*/}
            {/*    label='Time'*/}
            {/*    helperText='2h 30m 0s'*/}
            {/*    type="number"*/}
            {/*    register={register("time", {*/}
            {/*      required: themeMessages.RequiredField,*/}
            {/*    })}*/}
            {/*    error={!!errors.time}*/}
            {/*    errorMessage={errors?.time?.message as string}*/}
            {/*/>*/}
            <TimeInput label="24 hours" ampm={false}  rows={3}
                       register={register("time", {
                           required: themeMessages.RequiredField,
                       })}/>
            <ButtonPrimary text="Update" type="submit" classes="w-full" />
        </fieldset>
    </form>
  )
}
