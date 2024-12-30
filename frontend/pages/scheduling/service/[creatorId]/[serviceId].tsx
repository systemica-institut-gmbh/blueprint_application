import { useCallback, useEffect, useState } from "react"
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
import { getCalDavByIdService } from "services/calDav/calDavService"
import { CardData, ICalDav } from "@blueprint/shared/interfaces/calDavInterface"

/**
 * SchedulingService component for managing user services and displaying scheduling options.
 *
 * @returns {JSX.Element} The rendered Scheduling Service page component.
 */
const SchedulingService = () => {
    const router = useRouter();
    const { creatorId, serviceId } = router.query;

    const [userData, setUserData] = useState<UserAll | null>(null) // State to hold user data
    const [serviceData, setServiceData] = useState<ICalDav | null>(null)

    // Render button component with "Cancel" and "Confirm" buttons.
    const renderButton = (card: CardData) => (
        <div className="flex gap-4">
            <ButtonSecondary
                type="button"
                text="Auswählen"
                classes="w-full"
                aria-label="Auswählen"
                onClick={() => router.push(`/scheduling/user/${creatorId}/${card.id}`)}
            />
        </div>
    );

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
        }]

    // Fetches the user data by ID and updates the state.
    const getUserData = useCallback(async () => {
        try {
            const response = await getByIdService({ id: creatorId }); // Fetch user data from service
            if (response?.status === 200) {
                setUserData(response?.data?.data); // Update state with user data
            }
        } catch (error) {
            errorResponseApiHandler(error as AxiosError, router); // Handle any errors
        }
    }, [creatorId]);

    // Fetches the service associated with the user and updates the service list.
    const fetchService = useCallback(async () => {
        if (creatorId) {
            try {
                const response = await getCalDavByIdService(serviceId as string); // Fetch services by creator
                if (response?.status === 200) {
                    const responseData = response?.data?.data;
                    setServiceData(responseData)
                }
            } catch (error) {
                errorResponseApiHandler(error as AxiosError, router); // Handle any errors
            }
        }
    }, [serviceId]);

    // Effect hook that triggers fetching user data and services when the user ID is available.
    useEffect(() => {
        if (creatorId) {
            getUserData(); // Fetch user data when creatorId is available
        }
        if (serviceId) {
            fetchService(); // Fetch services when creatorId is available
        }
    }, [creatorId, serviceId]);

    return (
        <SchedulingLayout>
            <H1 text={serviceData?.serviceTitle || ""} className="!text-[32px] !leading-[38px] !font-semibold" />
            <H3 text={serviceData?.serviceDescription || ""} className="md:w-1/3 !text-color0E0E0E !font-medium pt-6" />
            {serviceList?.length > 0 &&
                <div className="pt-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <SchedulingCard cardsData={serviceList} renderButton={renderButton} />
                    </div>
                </div>
            }
            {userData &&
                <div className="pt-12">
                    <H1 text="Wichtige Informationen" className="!text-[32px] !leading-[38px] !font-semibold !pb-4" />
                    <UserProfileInfo userData={userData} />
                </div>
            }
        </SchedulingLayout>
    )
}

export default SchedulingService;