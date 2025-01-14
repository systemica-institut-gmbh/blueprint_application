import { useCallback, useContext, useEffect, useState } from "react";
import { useRouter } from "next/router";
import { AxiosError } from "axios";
import { getByIdService } from "services/user/userService";
import { createAppointmentBookingService, getCalDavByIdService } from "services/calDav/calDavService";
import { SchedulingContext } from "context/scheduling.context";
import { SchedulingLayout } from "components/layout/layout";
import AppointmentAction from "views/scheduling/appointment/action";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import H3 from "@blueprint/frontend/components/h3/h3";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { IAppointment, ICalDav } from "@blueprint/shared/interfaces/calDavInterface";
import { UserAll } from "@blueprint/shared/interfaces/userInterface";
import { IExternalUser } from "@blueprint/shared/interfaces/externalUserInterface";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";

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
    const { serviceId } = router.query;

    // State to hold user data
    const [userData, setUserData] = useState<UserAll | null>(null);

    // State to hold service data
    const [serviceData, setServiceData] = useState<ICalDav | null>(null);

    // State to handle whether the form has been submitted
    const [submitted, setSubmitted] = useState<boolean>(false);

    // Context for scheduling state and dispatch
    const { state: schedulingState, dispatch: SchedulingDispatch } = useContext(SchedulingContext) || {
        state: {},
        dispatch: () => { },
    };

    // State to hold final data (user, service, and appointment details)
    const [finalData, setFinalData] = useState(schedulingState);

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
                onClick={handleCancel}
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
                    if (!finalData?.user?._id) {
                        getUserData(responseData?.creatorId);
                    }
                    // If user data is already in the scheduling state, set it to local state
                    else if (finalData?.user) {
                        setUserData(finalData.user);
                    }
                }
            } catch (error) {
                // Handle any errors using the error response handler
                errorResponseApiHandler(error as AxiosError, router);
            }
        }
    }, [serviceId, finalData, SchedulingDispatch]);

    /**
     * Handles the confirmation of the appointment booking.
     * @returns {Promise<void>}
     */
    const handleConfirm = async () => {
        try {
            if (finalData?.user?._id) {
                const externalUserDetails: IExternalUser = {
                    userId: finalData?.user?._id,
                    cipher: finalData?.client?.cipher || "",
                    email: finalData?.client?.email || "",
                    firstName: finalData?.client?.firstName || "",
                    lastName: finalData?.client?.lastName || "",
                    tel: finalData?.client?.tel || "",
                    streetHouseAddress: finalData?.client?.streetHouseAddress || "",
                    postalCode: finalData?.client?.postalCode || "",
                    place: finalData?.client?.place || "",
                    country: finalData?.client?.country || "",
                    dob: finalData?.client?.dob || new Date(),
                };

                const payload: IAppointment = {
                    externalUserId: finalData?.client?._id?.toString() || "",
                    serviceId: finalData?.service?._id?.toString() || "",
                    creatorId: finalData?.user?._id?.toString() || "",
                    date: finalData.slot?.date || null,
                    startTime: finalData.slot?.startTime || "",
                    endTime: finalData.slot?.endTime || "",
                    externalUserDetails: !finalData?.client?._id ? externalUserDetails : null,
                };

                const response = await createAppointmentBookingService(payload);
                if (response.status === 200) {
                    setSubmitted(true);
                    setFinalData(schedulingState);
                    toast.custom(<Toast message={response?.data?.message} />);
                    SchedulingDispatch({ type: "INITIAL_STATE" });
                }
            }
        } catch (error) {
            // Handle any errors using the error response handler
            errorResponseApiHandler(error as AxiosError, router);
        }
    };

    /**
     * Handles the cancellation of the appointment and resets scheduling state.
     */
    const handleCancel = () => {
        SchedulingDispatch({ type: "INITIAL_STATE" });
        router.push(`/scheduling/${finalData?.user?._id}`);
    };

    /**
     * Effect hook that fetches service data and ensures the availability of appointment details.
     */
    useEffect(() => {
        if (serviceId) {
            // If the appointment cipher is not set in the scheduling state, redirect to the service page
            if (!finalData.slot?.date || !finalData.slot?.startTime || !finalData.slot?.endTime) {
                router.push(`/scheduling/appointment/${serviceId}`);
            }

            if (!finalData?.service) {
                // Fetch the service data for the given service ID
                fetchService();
            } else {
                if (finalData?.user) {
                    setUserData(finalData.user);
                }
                setServiceData(finalData?.service);
            }
        }
    }, [serviceId]);

    // Check if user has set availability
    const availability = userData?.availability;
    const hasAvailability = availability && availability?.length > 0;

    return (
        <SchedulingLayout>
            {hasAvailability ?
                <AppointmentAction action={1} submitted={submitted} schedulingData={finalData} bookingData={{ serviceId: serviceData, creatorDetails: userData }} renderButton={!submitted ? renderButton : () => null} />
                : <H3
                    text="Der Benutzer hat seine Verfügbarkeit nicht festgelegt. Um mit der Planung eines Dienstes fortzufahren, warten Sie bitte, bis der Benutzer seine Verfügbarkeit festlegt."
                    className="md:w-1/2 !text-color0E0E0E !font-medium pt-6"
                />
            }
        </SchedulingLayout>
    );
};

export default SchedulingConfirmation;