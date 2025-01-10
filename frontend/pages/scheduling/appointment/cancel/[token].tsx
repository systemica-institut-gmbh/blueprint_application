import { useContext, useState } from "react";
import { useRouter } from "next/router";
import dayjs, { Dayjs } from "dayjs";
import { AxiosError } from "axios";
import { SchedulingLayout } from "components/layout/layout";
import { deleteAppointmentBookingService } from "services/calDav/calDavService";
import { SchedulingContext } from "context/scheduling.context";
import AppointmentAction from "views/scheduling/appointment/action";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { BookingDataResponse, ICalDav } from "@blueprint/shared/interfaces/calDavInterface";
import { UserAll } from "@blueprint/shared/interfaces/userInterface";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";

// Set the locale to German
const CancelAppointment = () => {
    const router = useRouter();
    const { token } = router.query; // token: string | string[] | undefined

    const [bookingData, setBookingData] = useState<{ creatorDetails: UserAll, serviceId: ICalDav, date: Dayjs | null; startTime: string, _id: string }>();
    const [submitted, setSubmitted] = useState<boolean>(false)

    // Context for scheduling state and dispatch
    const { state: schedulingState, dispatch: SchedulingDispatch } = useContext(SchedulingContext) || {
        state: {},
        dispatch: () => { },
    };

    const getbookingCallBack = (responseData: BookingDataResponse) => {
        SchedulingDispatch({
            type: "SCHEDULING_SERVICE",
            payload: { service: responseData.serviceId },
        });

        SchedulingDispatch({
            type: "SCHEDULING_USER",
            payload: { user: { ...responseData.creatorId, ...responseData.creatorDetails } },
        });

        SchedulingDispatch({
            type: "SCHEDULING_CLIENT",
            payload: { client: { ...responseData.externalUserId, ...responseData.externalUserDetails } },
        });

        SchedulingDispatch({
            type: "SCHEDULING_DATA",
            payload: { slot: { date: dayjs(responseData.date).toDate(), startTime: responseData.startTime, endTime: responseData.endTime } },
        });

        setBookingData(responseData)
    }

    const handleConfirm = async () => {
        try {
            if (schedulingState?.user?._id && token && bookingData?._id) {
                const response = await deleteAppointmentBookingService(token.toString());
                if (response.status === 200) {
                    setSubmitted(true)
                    toast.custom(<Toast message={response.data.message} />);
                    SchedulingDispatch({ type: "INITIAL_STATE" });
                }
            }
        } catch (error) {
            // Handle any errors using the error response handler
            errorResponseApiHandler(error as AxiosError, router);
        }
    }

    // Renders a button component with "Auswählen" (Select) text.
    const renderButton = () => (
        <div className="flex gap-4">
            <ButtonPrimary
                type="button"
                text="Bestätigen"
                classes="w-full"
                aria-label="Bestätigen"
                onClick={handleConfirm}
            />
        </div>
    );

    return (
        <SchedulingLayout>
            <AppointmentAction action={2} submitted={submitted} schedulingData={schedulingState} bookingData={bookingData} renderButton={renderButton} getbookingCallBack={getbookingCallBack} />
        </SchedulingLayout>
    );
};

export default CancelAppointment;