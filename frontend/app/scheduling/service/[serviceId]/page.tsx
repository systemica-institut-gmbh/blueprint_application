"use client";

import { useCallback, useContext, useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { AxiosError } from "axios"
import { getByIdService } from "@blueprint/frontend/services/user/userService"
import { getCalDavByIdService } from "@blueprint/frontend/services/calDav/calDavService"
import H1 from "@blueprint/frontend/components/h1/h1"
import H3 from "@blueprint/frontend/components/h3/h3"
import SchedulingCard from "@blueprint/frontend/components/schedulingCard/schedulingCard"
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary"
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler"
import { CardData, ICalDav } from "@blueprint/shared/interfaces/calDavInterface"
import { UserAll } from "@blueprint/shared/interfaces/userInterface"
import { SchedulingLayout } from "components/layout/layout"
import InviterInfo from "views/scheduling/user/inviterInfo"
import { SchedulingContext } from "context/scheduling.context";

/**
 * SchedulingService component for managing user services and displaying scheduling options.
 *
 * @returns {JSX.Element} The rendered Scheduling Service page component.
 */
const SchedulingService = () => {
    const router = useRouter();
    const { serviceId } = useParams();

    const [userData, setUserData] = useState<UserAll | null>(null); // State to hold user data
    const [serviceData, setServiceData] = useState<ICalDav | null>(null)

    const { state: schedulingState, dispatch: SchedulingDispatch } = useContext(SchedulingContext) || {
        state: {},
        dispatch: () => { },
    };

    // Renders a button component with "Auswählen" (Select) text.
    const renderButton = (card: CardData) => (
        <div className="flex gap-4">
            <ButtonSecondary
                type="button"
                text="Auswählen"
                classes="w-full"
                aria-label="Auswählen"
                onClick={() => {
                    SchedulingDispatch({
                        type: "SCHEDULING_EXISTING_NEW_USER",
                        payload: { newOrExistUser: card?.id === "1" ? false : true },
                    });
                    router.push(`/scheduling/user/${card.id}`)
                }}
            />
        </div>
    );

    // Predefined list of service options
    const serviceList = [
        {
            id: "1",
            title: "Bestehende Klient:in",
            description: "Sie wurden bereits als Klient:in aufgenommen und sind in Behandlung."
        },
        {
            id: "2",
            title: "Neuklient:in",
            description: "Sie interessieren sich für ein Erstgespräch."
        }
    ]

    // Fetches the user data by the creator's ID and updates the global scheduling state.
    const getUserData = async (creatorId: string) => {
        try {
            const response = await getByIdService({ id: creatorId }); // Fetch user data by ID
            if (response?.status === 200) {
                const responseData = response?.data?.data;
                // Dispatch user data to global scheduling context
                SchedulingDispatch({
                    type: "SCHEDULING_USER",
                    payload: { user: responseData },
                });
                setUserData(responseData)
            }
        } catch (error) {
            // Handle API error responses
            errorResponseApiHandler(error as AxiosError, router);
        }
    };

    // Fetches the service details based on the serviceId and updates the scheduling context.
    const fetchService = useCallback(async () => {
        if (serviceId) {
            try {
                const response = await getCalDavByIdService(serviceId as string); // Fetch service details by serviceId
                if (response?.status === 200) {
                    const responseData = response?.data?.data;
                    setServiceData(responseData); // Set fetched service data to local state
                    // Dispatch service data to global scheduling context
                    SchedulingDispatch({
                        type: "SCHEDULING_SERVICE",
                        payload: { service: responseData },
                    });
                    // If user data is not available, fetch user data by creatorId
                    if (!schedulingState?.user?._id) {
                        getUserData(responseData?.creatorId); // Fetch user data associated with the service
                    } else if (schedulingState?.user) {
                        setUserData(schedulingState.user)
                    }
                }
            } catch (error) {
                // Handle API error responses
                errorResponseApiHandler(error as AxiosError, router);
            }
        }
    }, [serviceId, schedulingState, SchedulingDispatch]);

    // Effect hook to fetch service details and user data when serviceId changes.
    useEffect(() => {
        if (serviceId) {
            SchedulingDispatch({ type: "SCHEDULING_CLIENT", payload: { client: null } });
            fetchService(); // Fetch service details if serviceId is available
        }
    }, [serviceId]);

    const availability = userData?.availability;
    const hasAvailability = availability && availability?.length > 0;

    return (
        <>
            {userData &&
                <SchedulingLayout>
                    {hasAvailability ? (
                        <>
                            <H1 text={serviceData?.serviceTitle || ""} className="!text-[32px] !leading-[38px] !font-semibold" />
                            <H3 text={serviceData?.serviceDescription || ""} className="md:w-1/3 !text-color0E0E0E !font-medium pt-6" />
                            {serviceList?.length > 0 &&
                                <div className="pt-12">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <SchedulingCard cardsData={serviceList} renderButton={renderButton} />
                                    </div>
                                </div>
                            }
                            <InviterInfo userData={userData} />
                        </>
                    ) : (
                        <H3
                            text="Der Benutzer hat seine Verfügbarkeit nicht festgelegt. Um mit der Planung eines Dienstes fortzufahren, warten Sie bitte, bis der Benutzer seine Verfügbarkeit festlegt."
                            className="md:w-1/2 !text-color0E0E0E !font-medium pt-6"
                        />
                    )}
                </SchedulingLayout>
            }
        </>
    )
}

export default SchedulingService;