"use client";

import { useCallback, useContext, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { AxiosError } from "axios";
import { getByIdService } from "@blueprint/frontend/services/user/userService";
import { createAppointmentBookingService, getCalDavByIdService } from "@blueprint/frontend/services/calDav/calDavService";
import H3 from "@blueprint/frontend/components/h3/h3";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { IAppointment, ICalDav } from "@blueprint/shared/interfaces/calDavInterface";
import { UserAll } from "@blueprint/shared/interfaces/userInterface";
import { IExternalUser } from "@blueprint/shared/interfaces/externalUserInterface";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import { SchedulingLayout } from "components/layout/layout";
import AppointmentAction from "views/scheduling/appointment/action";
import { SchedulingContext } from "context/scheduling.context";

/**
 * SchedulingConfirmation Component
 *
 * This component handles the scheduling of an appointment. It fetches user and service data, allows the user to
 * select a time slot, and confirms the booking. If the user has not set availability, a message is displayed.
 * The component uses context to manage scheduling data and communicates with backend services to create the appointment.
 *
 * @component
 * @returns {JSX.Element} The SchedulingConfirmation page layout with its logic and UI components.
 */
const SchedulingConfirmation = () => {
    const router = useRouter();
    const { serviceId } = useParams();

    // State to hold user data
    const [userData, setUserData] = useState<UserAll | null>(null);

    // State to hold service data
    const [serviceData, setServiceData] = useState<ICalDav | null>(null);

    // State to handle whether the form has been confirmed
    const [confirmed, setConfirmed] = useState<boolean>(false);

    // State to handle whether the form has been submitted
    const [submitted, setSubmitted] = useState<boolean>(false);

    // Context for scheduling state and dispatch
    const { state: schedulingState, dispatch: SchedulingDispatch } = useContext(SchedulingContext) || {
        state: {},
        dispatch: () => { },
    };

    /**
     * Renders the button components for selecting and confirming the appointment.
     * @returns {JSX.Element} The buttons for confirming or canceling the appointment.
     */
    const renderButton = () => (
        <div className="flex gap-4">
            <ButtonSecondary
                type="button"
                text="Auswählen"
                classes="w-full"
                aria-label="Auswählen"
                onClick={!confirmed ? handleCancel : () => { }}
            />
            <ButtonPrimary
                type="button"
                text={confirmed ? "Wird übermittelt..." : "Bestätigen"}
                classes="w-full"
                aria-label="Bestätigen"
                onClick={!confirmed ? handleConfirm : () => { }}
            />
        </div>
    );

    /**
     * Fetches user data by creator ID and updates the context state with the user details.
     * @param {string} creatorId - The creator ID of the user whose data needs to be fetched.
     */
    const getUserData = async (creatorId: string) => {
        try {
            // Send a request to fetch user data by creator ID
            const response = await getByIdService({ id: creatorId });

            if (response?.status === 200) {
                const responseData = response?.data?.data;

                // Dispatch an action to update the scheduling state with the user data
                SchedulingDispatch({
                    type: "SCHEDULING_USER",
                    payload: { user: responseData },
                });

                // Update the local state with the fetched user data
                setUserData(responseData);
            }
        } catch (error) {
            // Handle any errors using the error response API handler
            errorResponseApiHandler(error as AxiosError, router);
        }
    };

    /**
     * Fetches the service data based on the service ID and updates the context and local state.
     * @returns {Promise<void>}
     */
    const fetchService = useCallback(async () => {
        if (serviceId) {
            try {
                // Fetch service data by service ID
                const response = await getCalDavByIdService(serviceId as string);

                // Check if the response status is successful
                if (response?.status === 200) {
                    const responseData = response?.data?.data;

                    // Set the fetched service data to state
                    setServiceData(responseData);

                    // Dispatch action to update scheduling context with service data
                    SchedulingDispatch({
                        type: "SCHEDULING_SERVICE",
                        payload: { service: responseData },
                    });

                    // If user data is not already in the scheduling state, fetch it using the creator ID
                    if (!schedulingState?.user?._id) {
                        getUserData(responseData?.creatorId);
                    }
                    // If user data is already in the scheduling state, set it to local state
                    else if (schedulingState?.user) {
                        setUserData(schedulingState.user);
                    }
                }
            } catch (error) {
                // Handle any errors using the error response handler
                errorResponseApiHandler(error as AxiosError, router);
            }
        }
    }, [serviceId, schedulingState, SchedulingDispatch]);

    /**
     * Handles the confirmation of the appointment booking.
     * @returns {Promise<void>}
     */
    const handleConfirm = async () => {
        try {
            if (schedulingState?.user?._id) {
                setConfirmed(true)
                const externalUserDetails: IExternalUser = {
                    userId: schedulingState?.user?._id,
                    cipher: schedulingState?.client?.cipher || "",
                    email: schedulingState?.client?.email || "",
                    firstName: schedulingState?.client?.firstName || "",
                    lastName: schedulingState?.client?.lastName || "",
                    tel: schedulingState?.client?.tel || "",
                    streetHouseAddress: schedulingState?.client?.streetHouseAddress || "",
                    postalCode: schedulingState?.client?.postalCode || "",
                    place: schedulingState?.client?.place || "",
                    country: schedulingState?.client?.country || "",
                    dob: schedulingState?.client?.dob || new Date(),
                    isScheduled: true,
                    isActive: 1
                };

                const payload: IAppointment = {
                    externalUserId: schedulingState?.client?._id?.toString() || "",
                    serviceId: schedulingState?.service?._id?.toString() || "",
                    creatorId: schedulingState?.user?._id?.toString() || "",
                    date: schedulingState.slot?.date || null,
                    startTime: schedulingState.slot?.startTime || "",
                    endTime: schedulingState.slot?.endTime || "",
                    externalUserDetails: !schedulingState?.client?._id ? externalUserDetails : null,
                };

                const response = await createAppointmentBookingService(payload);
                if (response.status === 200) {
                    setConfirmed(false);
                    setSubmitted(true);
                    const responseData = response.data.data
                    SchedulingDispatch({ type: "INITIAL_STATE" });
                    router.push(`/appointment/confirmed/${responseData.token}`)
                }
            } else {
                setConfirmed(false)
            }
        } catch (error) {
            setConfirmed(false)
            // Handle any errors using the error response handler
            errorResponseApiHandler(error as AxiosError, router);
        }
    };

    /**
     * Handles the cancellation of the appointment and resets scheduling state.
     */
    const handleCancel = () => {
        router.push(`/scheduling/appointment/${schedulingState?.service?._id}`);
    };

    /**
     * Effect hook that fetches service data and ensures the availability of appointment details.
     */
    useEffect(() => {
        if (serviceId) {
            // If the appointment cipher is not set in the scheduling state, redirect to the service page
            if (!schedulingState.slot?.date || !schedulingState.slot?.startTime || !schedulingState.slot?.endTime) {
                router.push(`/scheduling/appointment/${serviceId}`);
            }

            if (!schedulingState?.service) {
                // Fetch the service data for the given service ID
                fetchService();
            } else {
                if (schedulingState?.user) {
                    setUserData(schedulingState.user);
                }
                setServiceData(schedulingState?.service);
            }
        }
    }, [serviceId]);

    // Check if user has set availability
    const availability = userData?.availability;
    const hasAvailability = availability && availability?.length > 0;

    return (
        <SchedulingLayout>
            {hasAvailability ?
                <AppointmentAction action={1} submitted={false} schedulingData={schedulingState} bookingData={{ serviceId: serviceData, creatorDetails: userData }} renderButton={!submitted ? renderButton : () => null} />
                : <H3
                    text="Der Benutzer hat seine Verfügbarkeit nicht festgelegt. Um mit der Planung eines Dienstes fortzufahren, warten Sie bitte, bis der Benutzer seine Verfügbarkeit festlegt."
                    className="md:w-1/2 !text-color0E0E0E !font-medium pt-6"
                />
            }
        </SchedulingLayout>
    );
};

export default SchedulingConfirmation;