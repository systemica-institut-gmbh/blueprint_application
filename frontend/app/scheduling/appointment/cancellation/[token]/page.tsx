"use client";

import { useContext, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import dayjs, { Dayjs } from "dayjs";
import { AxiosError } from "axios";
import { deleteAppointmentBookingService } from "@blueprint/frontend/services/calDav/calDavService";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { BookingDataResponse, ICalDav } from "@blueprint/shared/interfaces/calDavInterface";
import { UserAll } from "@blueprint/shared/interfaces/userInterface";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { SchedulingLayout } from "components/layout/layout";
import AppointmentAction from "views/scheduling/appointment/action";
import { SchedulingContext } from "context/scheduling.context";

/**
 * CancelAppointment Component
 *
 * This component handles the cancellation of an appointment. It uses context to manage scheduling data
 * and communicates with backend services to delete an appointment. The component also displays a confirmation button
 * and provides feedback to the user through toast notifications.
 *
 * @component
 * @returns {JSX.Element} The CancelAppointment page layout with its logic and UI components.
 */
const CancelAppointment = () => {
    const router = useRouter();
    const { token } = useParams(); // token: string | string[] | undefined

    // State hold for booking data
    const [bookingData, setBookingData] = useState<{
        creatorDetails: UserAll;
        serviceId: ICalDav;
        date: Dayjs | null;
        startTime: string;
        _id: string;
    }>();

    // Hold state for submit press or not
    const [submitted, setSubmitted] = useState<boolean>(false);

    // Context for scheduling state and dispatch
    const { state: schedulingState, dispatch: SchedulingDispatch } = useContext(SchedulingContext) || {
        state: {},
        dispatch: () => { },
    };

    // Callback to process booking data and update scheduling context.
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
            payload: {
                slot: {
                    date: dayjs(responseData.date).toDate(),
                    startTime: responseData.startTime,
                    endTime: responseData.endTime,
                },
            },
        });

        setBookingData(responseData);
    };

    // Handles the confirmation of the appointment cancellation.
    const handleConfirm = async () => {
        try {
            if (schedulingState?.user?._id && token && bookingData?._id) {
                const response = await deleteAppointmentBookingService(token.toString());
                if (response.status === 200) {
                    setSubmitted(true);
                    toast.custom(<Toast message={response.data.message} />);
                    SchedulingDispatch({ type: "INITIAL_STATE" });
                }
            }
        } catch (error) {
            // Handle any errors using the error response handler
            errorResponseApiHandler(error as AxiosError, router);
        }
    };

    // Renders the confirmation button for canceling the appointment.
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
            <AppointmentAction
                action={2}
                submitted={submitted}
                schedulingData={schedulingState}
                bookingData={bookingData}
                renderButton={renderButton}
                getbookingCallBack={getbookingCallBack}
            />
        </SchedulingLayout>
    );
};

export default CancelAppointment;