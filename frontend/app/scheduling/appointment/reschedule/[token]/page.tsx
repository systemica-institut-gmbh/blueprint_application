"use client";

import { useContext, useState } from "react";
import { AxiosError } from "axios";
import dayjs, { Dayjs } from "dayjs";
import { useParams, useRouter } from "next/navigation";
import 'dayjs/locale/de';
import { updateAppointmentBookingService } from "@blueprint/frontend/services/calDav/calDavService";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { BookingDataResponse, ICalDav, UpdateAppointmentBookingPayload } from "@blueprint/shared/interfaces/calDavInterface";
import { UserAll } from "@blueprint/shared/interfaces/userInterface";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { SchedulingLayout } from "components/layout/layout";
import AppointmentAction from "views/scheduling/appointment/action";
import { SchedulingContext } from "context/scheduling.context";

// Set the locale to German
dayjs.locale('de');

/**
 * Component that allows the user to reschedule an appointment.
 * Handles fetching booking data, selecting a new slot, and confirming the reschedule.
 * 
 * @component
 * @returns {JSX.Element} The SchedulingConfirmation page layout with its logic and UI components.
 */
const RescheduleAppointment = () => {
    const router = useRouter();
    const { token } = useParams(); // token: string | string[] | undefined

    // Context for scheduling state and dispatch
    const { state: schedulingState, dispatch: SchedulingDispatch } = useContext(SchedulingContext) || {
        state: {},
        dispatch: () => { },
    };

    // State to hold booking data
    const [bookingData, setBookingData] = useState<{ creatorDetails: UserAll, serviceId: ICalDav, date: Dayjs | null; startTime: string, _id: string }>();
    // State to handle whether the form has been submitted
    const [submitted, setSubmitted] = useState<boolean>(false)
    // State to handle whether the form has been confirmed
    const [confirmed, setConfirmed] = useState<boolean>(false)
    // State to hold finaldata
    const [finalData, setFinalData] = useState(schedulingState);

    /**
     * Callback function to update scheduling context with booking data.
     * @param {BookingDataResponse} responseData - The booking data response to update context with.
     */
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

        SchedulingDispatch({
            type: "SCHEDULING_EXISTING_NEW_USER",
            payload: { newOrExistUser: false },
        });

        setBookingData(responseData); // Set the booking data to state
    }

    /**
     * Handles the submission of a selected slot for rescheduling.
     * @param {string} slot - The time slot selected by the user.
     * @param {Dayjs | null} date - The date for the selected slot.
     */
    const handleSubmit = async (slot: string, date: Dayjs | null) => {
        if (date && token) {
            const serviceDuration = bookingData?.serviceId?.serviceDuration || 0; // Get the service duration
            const yesterday = dayjs().subtract(1, "day").format("YYYY-MM-DD"); // Get yesterday's date
            const endTime = dayjs(`${yesterday}T${slot}`).add(serviceDuration, "minute").format("HH:mm"); // Calculate the end time

            const payload = {
                slot: {
                    date: date?.toDate() || null,  // Ensure date is non-null
                    startTime: slot,
                    endTime: endTime
                }
            };

            // Dispatching the action to update the scheduling context
            SchedulingDispatch({
                type: "SCHEDULING_DATA",
                payload: payload,
            });

            setFinalData({ ...schedulingState, slot: payload.slot }); // Update the finalData with new slot data

            setSubmitted(true); // Set the submitted flag to true
        }
    }

    /**
     * Handles confirming the rescheduled appointment and sending the update request.
     */
    const handleConfirm = async () => {
        try {
            if (finalData?.user?._id && token && bookingData?._id) { // Check if necessary data is available
                const payload: UpdateAppointmentBookingPayload = {
                    token: token.toString(),
                    bookingId: bookingData?._id.toString(),
                    date: finalData.slot?.date || null,
                    startTime: finalData.slot?.startTime || "",
                    endTime: finalData.slot?.endTime || "",
                };

                const response = await updateAppointmentBookingService(payload); // Call service to update appointment
                if (response.status === 200) {
                    setConfirmed(true); // Set confirmed flag to true
                    setFinalData(schedulingState); // Update the finalData with current scheduling state
                    toast.custom(<Toast message={response?.data?.message} />); // Show confirmation toast
                    SchedulingDispatch({ type: "INITIAL_STATE" }); // Reset the scheduling state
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
                onClick={() => setSubmitted(false)} // Reset submitted flag on "Auswählen"
            />
            <ButtonPrimary
                type="button"
                text="Bestätigen"
                classes="w-full"
                aria-label="Bestätigen"
                onClick={handleConfirm} // Trigger the handleConfirm function when clicked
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