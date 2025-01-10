import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import H1 from "@blueprint/frontend/components/h1/h1";
import H3 from "@blueprint/frontend/components/h3/h3";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { ICalDav } from "@blueprint/shared/interfaces/calDavInterface";
import { UserAll } from "@blueprint/shared/interfaces/userInterface";
import { AxiosError } from "axios";
import { SchedulingLayout } from "components/layout/layout";
import dayjs, { Dayjs } from "dayjs";
import { useRouter } from "next/router";
import { useContext, useEffect, useState } from "react";
import { deleteAppointmentBookingService, getBookingDataByTokenService } from "services/calDav/calDavService";
import InviterInfo from "views/scheduling/user/inviterInfo";
import { SchedulingContext } from "context/scheduling.context";
import SchedulingCard from "@blueprint/frontend/components/schedulingCard/schedulingCard";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";

// Set the locale to German
const RescheduleAppointment = () => {
    const router = useRouter();
    const { token } = router.query; // token: string | string[] | undefined

    const [bookingData, setBookingData] = useState<{ creatorDetails: UserAll, serviceId: ICalDav, date: Dayjs | null; startTime: string, _id: string }>();
    const [confirmed, setConfirmed] = useState<boolean>(false)

    // Context for scheduling state and dispatch
    const { state: schedulingState, dispatch: SchedulingDispatch } = useContext(SchedulingContext) || {
        state: {},
        dispatch: () => { },
    };
    console.log('schedulingState', schedulingState)
    // Function to fetch booking details
    const getBookingDetails = async (id: string) => {
        try {
            const response = await getBookingDataByTokenService(id);
            if (response.status == 200) {
                const responseData = response.data.data
                const formattedDate = responseData.date ? dayjs(responseData.date) : null;
                setBookingData(responseData)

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

                // Dispatching the action
                SchedulingDispatch({
                    type: "SCHEDULING_DATA",
                    payload: {
                        slot: {
                            date: responseData.date || null,
                            startTime: responseData.startTime,
                            endTime: responseData.endTime
                        }
                    },
                });
            }
        } catch (error) {
            // Handle any errors using the error response API handler
            errorResponseApiHandler(error as AxiosError, router);
        }
    };

    useEffect(() => {
        if (typeof token === "string") {
            getBookingDetails(token); // Call only if token is a valid string
        }
    }, [token]);

    const handleConfirm = async () => {
        try {
            if (schedulingState?.user?._id && token && bookingData?._id) {
                const response = await deleteAppointmentBookingService(token.toString());
                if (response.status === 200) {
                    setConfirmed(true)
                    toast.custom(<Toast message="Ihr Termin wurde erfolgreich abgesagt." />);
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
        <>
            {bookingData &&
                <SchedulingLayout>
                    <H1 text={"Terminstornierung stornieren"} className="!text-[32px] !leading-[38px] !font-semibold" />
                    <H3 text={!confirmed ? `Drücken Sie Weiter, um zu löschen.` : `Der Termin wurde abgesagt. Bitte beachten Sie, dass je nach Zeitpunkt der Stornierung eine Stornogebühr anfallen kann.`} className="md:w-1/2 !text-color0E0E0E !font-medium pt-6" />

                    {!confirmed &&
                        <div className="pt-12">
                            {schedulingState?.slot?.date && schedulingState?.slot?.startTime &&
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                    <SchedulingCard cardsData={[{
                                        id: schedulingState?.user?._id?.toString(),
                                        title: bookingData?.serviceId?.serviceTitle,
                                        description: bookingData?.serviceId?.serviceDescription,
                                        duration: `${String(bookingData?.serviceId?.serviceDuration)} Minuten`,
                                        cost: `${String(bookingData?.serviceId?.serviceCost)} EUR`,
                                        address: `${bookingData?.serviceId?.serviceStreet}, ${bookingData?.serviceId?.servicePincode} ${bookingData?.serviceId?.servicePlace}`,
                                        date: schedulingState.slot.date ? dayjs(schedulingState.slot.date).format("DD.MM.YYYY") : "",
                                        time: `${schedulingState.slot.startTime} - ${schedulingState.slot.endTime} Uhr`
                                    }]} renderButton={renderButton} />
                                </div>
                            }
                        </div>
                    }
                    <InviterInfo userData={bookingData.creatorDetails} />

                </SchedulingLayout>
            }
        </>
    );
};

export default RescheduleAppointment;