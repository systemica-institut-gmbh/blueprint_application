import { useCallback, useContext, useEffect, useState } from "react"
import { useRouter } from "next/router"
import { AxiosError } from "axios"
import { SchedulingLayout } from "components/layout/layout"
import { getByIdService } from "services/user/userService"
import H1 from "@blueprint/frontend/components/h1/h1"
import H3 from "@blueprint/frontend/components/h3/h3"
import SchedulingCard from "@blueprint/frontend/components/schedulingCard/schedulingCard"
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary"
import UserProfileInfo from "@blueprint/frontend/components/userProfileInfo/userProfileInfo"
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler"
import { UserAll } from "@blueprint/shared/interfaces/userInterface"
import { getAllCalDavsByCreatorService } from "services/calDav/calDavService"
import { CardData, ICalDav } from "@blueprint/shared/interfaces/calDavInterface"
import { SchedulingContext } from "context/scheduling.context"

/**
 * Scheduling component for managing user services and displaying scheduling options.
 *
 * @returns {JSX.Element} The rendered Scheduling page component.
 */
const Scheduling = () => {
    const router = useRouter();
    const { userId } = router.query;

    const [userData, setUserData] = useState<UserAll | null>(null) // State to hold user data
    const [servicesList, setServicesList] = useState<{
        title?: string;
        description?: string;
        duration?: string;
        cost?: string;
        address?: string;
        date?: string;
        time?: string;
    }[]>([]) // State to hold available services list

    const { state: SchedulingState, dispatch: SchedulingDispatch } = useContext(SchedulingContext) || {
        state: {},
        dispatch: () => { },
    };
    console.log('SchedulingState', SchedulingState)

    // Render button component with "Cancel" and "Confirm" buttons.
    const renderButton = (card: CardData) => (
        <div className="flex gap-4">
            <ButtonSecondary
                type="button"
                text="Auswählen"
                classes="w-full"
                aria-label="Auswählen"
                onClick={() => router.push(`/scheduling/service/${card.id}`)}
            />
        </div>
    );

    // Fetches the user data by ID and updates the state.
    const getUserData = useCallback(async () => {
        try {
            const response = await getByIdService({ id: userId }); // Fetch user data from service
            if (response?.status === 200) {
                setUserData(response?.data?.data); // Update state with user data
                SchedulingDispatch({
                    type: "SCHEDULING_USER",
                    payload: { user: response?.data?.data },
                });
            }
        } catch (error) {
            errorResponseApiHandler(error as AxiosError, router); // Handle any errors
        }
    }, [userId]);

    // Fetches all the services associated with the user and updates the service list.
    const fetchServices = useCallback(async () => {
        if (userId) {
            try {
                const response = await getAllCalDavsByCreatorService(userId as string); // Fetch services by creator
                if (response?.status === 200) {
                    const responseData = response?.data?.data;
                    const sevices = responseData?.list.map((service: ICalDav) => ({
                        id: service._id,
                        title: service.serviceTitle,
                        description: service.serviceDescription,
                        duration: `${service.serviceDuration} Minuten`,
                        cost: `${service.serviceCost} EUR`,
                        address: `${service.serviceStreet}, ${service.servicePincode} ${service.servicePlace}`,
                    }));
                    setServicesList(sevices); // Update state with services list
                }
            } catch (error) {
                errorResponseApiHandler(error as AxiosError, router); // Handle any errors
            }
        }
    }, [userId]);

    // Effect hook that triggers fetching user data and services when the user ID is available.
    useEffect(() => {
        if (userId) {
            fetchServices(); // Fetch services when userId is available
            getUserData(); // Fetch user data when userId is available
        }
    }, [userId]);

    return (
        <SchedulingLayout>
            {SchedulingState?.user?.availability && SchedulingState?.user?.availability?.length > 0 &&
                <>
                    <H1 text="Terminplanung" className="!text-[32px] !leading-[38px] !font-semibold" />
                    <H3 text="Falls wir Sie in der Testphase nicht überzeugen können, wird Ihr Nutzerkonto automatisch gelöscht. Keine Abofalle." className="md:w-1/3 !text-color0E0E0E !font-medium pt-6" />
                    {servicesList?.length > 0 &&
                        <div className="pt-12">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <SchedulingCard cardsData={servicesList} renderButton={renderButton} />
                            </div>
                        </div>
                    }
                    {userData &&
                        <div className="pt-12">
                            <H1 text="Wichtige Informationen" className="!text-[32px] !leading-[38px] !font-semibold !pb-4" />
                            <UserProfileInfo userData={userData} />
                        </div>
                    }
                </>
            }
            {SchedulingState?.user?.availability && SchedulingState?.user?.availability?.length === 0 &&
                <H3 text="Der Benutzer hat seine Verfügbarkeit nicht festgelegt. Um mit der Planung eines Dienstes fortzufahren, warten Sie bitte, bis der Benutzer seine Verfügbarkeit festlegt." className="md:w-1/2 !text-color0E0E0E !font-medium pt-6" />
            }
        </SchedulingLayout>
    )
}

export default Scheduling;