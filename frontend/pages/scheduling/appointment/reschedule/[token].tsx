import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { BookingDataResponse, ICalDav, UpdateAppointmentBookingPayload } from "@blueprint/shared/interfaces/calDavInterface";
import { UserAll } from "@blueprint/shared/interfaces/userInterface";
import { AxiosError } from "axios";
import { SchedulingLayout } from "components/layout/layout";
import dayjs, { Dayjs } from "dayjs";
import { useRouter } from "next/router";
import { useContext, useState } from "react";
import 'dayjs/locale/de';
import { updateAppointmentBookingService } from "services/calDav/calDavService";
import { SchedulingContext } from "context/scheduling.context";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import AppointmentAction from "views/scheduling/appointment/action";

// Set the locale to German
dayjs.locale('de');
const RescheduleAppointment = () => {
    const router = useRouter();
    const { token } = router.query; // token: string | string[] | undefined

    const [bookingData, setBookingData] = useState<{ creatorDetails: UserAll, serviceId: ICalDav, date: Dayjs | null; startTime: string, _id: string }>();

    const [submitted, setSubmitted] = useState<boolean>(false)
    const [confirmed, setConfirmed] = useState<boolean>(false)

    // Context for scheduling state and dispatch
    const { state: schedulingState, dispatch: SchedulingDispatch } = useContext(SchedulingContext) || {
        state: {},
        dispatch: () => { },
    };

    const [finalData, setFinalData] = useState(schedulingState);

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

        setBookingData(responseData);
    }

    const handleSubmit = async (slot: string, date: Dayjs | null) => {
        if (date && token) {
            const serviceDuration = bookingData?.serviceId?.serviceDuration || 0;
            const yesterday = dayjs().subtract(1, "day").format("YYYY-MM-DD");
            const endTime = dayjs(`${yesterday}T${slot}`).add(serviceDuration, "minute").format("HH:mm");

            // Make sure payload structure matches the expected state
            const payload = {
                slot: {
                    date: date?.toDate() || null,  // Ensure date is non-null
                    startTime: slot,
                    endTime: endTime
                }
            };

            // Dispatching the action
            SchedulingDispatch({
                type: "SCHEDULING_DATA",
                payload: payload,
            });

            // Update finalData state with the new slot data
            setFinalData({ ...schedulingState, slot: payload.slot });

            setSubmitted(true);
        }
    }

    const handleConfirm = async () => {
        try {
            if (finalData?.user?._id && token && bookingData?._id) {
                const payload: UpdateAppointmentBookingPayload = {
                    token: token.toString(),
                    bookingId: bookingData?._id.toString(),
                    date: finalData.slot?.date || null,
                    startTime: finalData.slot?.startTime || "",
                    endTime: finalData.slot?.endTime || "",
                };
                const response = await updateAppointmentBookingService(payload);
                if (response.status === 200) {
                    setConfirmed(true)
                    setFinalData(schedulingState)
                    toast.custom(<Toast message={response?.data?.message} />);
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
            <ButtonSecondary
                type="button"
                text="Auswählen"
                classes="w-full"
                aria-label="Auswählen"
                onClick={() => setSubmitted(false)}
            />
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
            <AppointmentAction action={3} submitted={submitted} schedulingData={finalData} bookingData={bookingData} renderButton={!confirmed ? renderButton : () => null} getbookingCallBack={getbookingCallBack} handleSubmit={handleSubmit} />
        </SchedulingLayout>
    );
};

export default RescheduleAppointment;