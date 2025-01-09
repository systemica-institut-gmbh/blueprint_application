import { useCallback, useContext, useEffect, useState } from "react";
import { useRouter } from "next/router";
import { AxiosError } from "axios";
import dayjs from "dayjs";
import { getByIdService } from "services/user/userService";
import { createAppointmentBookingService, getCalDavByIdService } from "services/calDav/calDavService";
import { SchedulingContext } from "context/scheduling.context";
import { SchedulingLayout } from "components/layout/layout";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import H1 from "@blueprint/frontend/components/h1/h1";
import H3 from "@blueprint/frontend/components/h3/h3";
import UserProfileInfo from "@blueprint/frontend/components/userProfileInfo/userProfileInfo";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { CardData, IAppointment, ICalDav } from "@blueprint/shared/interfaces/calDavInterface";
import { UserAll } from "@blueprint/shared/interfaces/userInterface";
import { IExternalUser } from "@blueprint/shared/interfaces/externalUserInterface";
import SchedulingCard from "@blueprint/frontend/components/schedulingCard/schedulingCard";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";

/**
 * Component for displaying the scheduling appointment page.
 * Fetches user and service data and allows the user to select a time slot for an appointment.
 * @returns JSX.Element
 */

const SchedulingConfirmation = () => {
    const router = useRouter();
    const { serviceId } = router.query;

    // State to hold user data
    const [userData, setUserData] = useState<UserAll | null>(null);
    // State to hold service data
    const [serviceData, setServiceData] = useState<ICalDav | null>(null);
    const [confirmed, setConfirmed] = useState<boolean>(false)

    // Context for scheduling state and dispatch
    const { state: schedulingState, dispatch: SchedulingDispatch } = useContext(SchedulingContext) || {
        state: {},
        dispatch: () => { },
    };

    const [finalData, setFinalData] = useState(schedulingState)

    // Renders a button component with "Auswählen" (Select) text.
    const renderButton = (card: CardData) => (
        <div className="flex gap-4">
            <ButtonSecondary
                type="button"
                text="Auswählen"
                classes="w-full"
                aria-label="Auswählen"
                onClick={() => handleCancel(card)}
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

    // Fetch user data by creator ID and update the context state.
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

    // Fetch service data by service ID and update the context state.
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

    const handleConfirm = async () => {
        try {
            if (finalData?.user?._id) {
                const externalUserDetails: IExternalUser = {
                    userId: finalData?.user?._id,
                    cipher: finalData?.client?.cipher || "",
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
                    setConfirmed(true);
                    setFinalData(schedulingState)
                    toast.custom(<Toast message="Ihr Termin wurde erfolgreich vereinbart." />);
                    SchedulingDispatch({ type: "INITIAL_STATE" });
                }

            }
        } catch (error) {
            // Handle any errors using the error response handler
            errorResponseApiHandler(error as AxiosError, router);
        }
    }

    const handleCancel = (card: CardData) => {
        SchedulingDispatch({ type: "INITIAL_STATE" });
        router.push(`/scheduling/${card.id}`)
    }

    // Effect hook to fetch service data and ensure an appointment cipher exists in the state.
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
                setServiceData(finalData?.service)
            }
        }
    }, [serviceId]);

    // Check if user has set availability
    const availability = userData?.availability;
    const hasAvailability = availability && availability?.length > 0;

    return (
        <>
            {userData && (
                <SchedulingLayout>
                    {hasAvailability ? (
                        <>
                            <H1 text={"Terminbuchung bestätigen"} className="!text-[32px] !leading-[38px] !font-semibold" />
                            <H3 text={!confirmed ? `Bitte bestätigen Sie Ihre Terminbuchung.` : `Ihr Termin wurde erfolgreich vereinbart.`} className="md:w-1/3 !text-color0E0E0E !font-medium pt-6" />
                            {finalData?.slot?.date && finalData?.slot?.startTime &&
                                <div className="pt-12">
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                        <SchedulingCard cardsData={[{
                                            id: finalData?.user?._id?.toString(),
                                            title: serviceData?.serviceTitle,
                                            description: serviceData?.serviceDescription,
                                            duration: `${String(serviceData?.serviceDuration)} Minuten`,
                                            cost: `${String(serviceData?.serviceCost)} EUR`,
                                            address: `${serviceData?.serviceStreet}, ${serviceData?.servicePincode} ${serviceData?.servicePlace}`,
                                            date: finalData.slot.date ? dayjs(finalData.slot.date).format("DD.MM.YYYY") : "",
                                            time: `${finalData.slot.startTime} - ${finalData.slot.endTime} Uhr`
                                        }]} renderButton={!confirmed ? renderButton : () => null} />
                                    </div>
                                </div>
                            }
                            <div className="pt-12">
                                <H1 text="Wichtige Informationen" className="!text-[32px] !leading-[38px] !font-semibold !pb-4" />
                                <UserProfileInfo userData={userData} />
                            </div>
                        </>
                    ) : (
                        <H3
                            text="Der Benutzer hat seine Verfügbarkeit nicht festgelegt. Um mit der Planung eines Dienstes fortzufahren, warten Sie bitte, bis der Benutzer seine Verfügbarkeit festlegt."
                            className="md:w-1/2 !text-color0E0E0E !font-medium pt-6"
                        />
                    )}
                </SchedulingLayout>
            )}
        </>
    );
};

export default SchedulingConfirmation;