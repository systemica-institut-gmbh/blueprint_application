import { useCallback, useContext, useEffect, useState } from "react";
import { useRouter } from "next/router";
import { AxiosError } from "axios";
import dayjs, { Dayjs } from "dayjs";
import { getByIdService } from "services/user/userService";
import { getCalDavByIdService } from "services/calDav/calDavService";
import { SchedulingContext } from "context/scheduling.context";
import { SchedulingLayout } from "components/layout/layout";
import H1 from "@blueprint/frontend/components/h1/h1";
import H3 from "@blueprint/frontend/components/h3/h3";
import UserProfileInfo from "@blueprint/frontend/components/userProfileInfo/userProfileInfo";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { ICalDav } from "@blueprint/shared/interfaces/calDavInterface";
import CalenderBasic from "@blueprint/frontend/components/calendar/calendarBasic";
import { UserAll } from "@blueprint/shared/interfaces/userInterface";

/**
 * Component for displaying the scheduling appointment page.
 * Fetches user and service data and allows the user to select a time slot for an appointment.
 * @returns JSX.Element
 */
const SchedulingAppointment = () => {
    const router = useRouter();
    const { serviceId } = router.query;

    // State to hold user data
    const [userData, setUserData] = useState<UserAll | null>(null);
    // State to hold service data
    const [serviceData, setServiceData] = useState<ICalDav | null>(null);
    // State to hold the selected date
    const [date, setDate] = useState<Dayjs | null>(dayjs("2025-01-01"));

    // Context for scheduling state and dispatch
    const { state: schedulingState, dispatch: SchedulingDispatch } = useContext(SchedulingContext) || {
        state: {},
        dispatch: () => { },
    };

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

    // Effect hook to fetch service data and ensure an appointment cipher exists in the state.
    useEffect(() => {
        if (serviceId) {
            // If the appointment cipher is not set in the scheduling state, redirect to the service page
            if (!schedulingState.appointment?.cipher) {
                router.push(`/scheduling/service/${serviceId}`);
            }

            // Fetch the service data for the given service ID
            fetchService();
        }
    }, [serviceId]);

    // List of time slots for example
    const timeSlots = [
        "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00",
    ];

    // Splitting time slots into columns
    const columns = [];
    for (let i = 0; i < timeSlots.length; i += 5) {
        columns.push(timeSlots.slice(i, i + 5));
    }

    // Handles changes to the selected date.
    const handleDateChange = (newValue: Dayjs | null) => {
        console.log("newValue", newValue);
        setDate(newValue);
    };

    // Check if user has set availability
    const availability = userData?.availability;
    const hasAvailability = availability && availability?.length > 0;

    return (
        <>
            {userData && (
                <SchedulingLayout>
                    {hasAvailability ? (
                        <>
                            <H1 text={serviceData?.serviceTitle || ""} className="!text-[32px] !leading-[38px] !font-semibold" />
                            <H3 text={serviceData?.serviceDescription || ""} className="md:w-1/3 !text-color0E0E0E !font-medium pt-6" />

                            <div className="flex items-start justify-start w-full pt-12">
                                <div className="flex flex-col md:flex-row border border-colorD6D8DC w-full">
                                    <div className="border-colorD6D8DC md:border-r w-full lg:w-1/3">
                                        <CalenderBasic
                                            value={date}
                                            onChange={handleDateChange}
                                            minDate={dayjs("2025-01-01")}
                                            maxDate={dayjs("2025-02-15")}
                                            disabledDaysOfWeek={[5, 6]}
                                            disableHighlightToday
                                        />
                                    </div>
                                    <div className="w-full overflow-hidden">
                                        <H3 text={"Donnerstag, 01.01.2025"} className="!text-color3C3C3C !text-lg !font-semibold pt-6 mb-4 px-6" />

                                        <div className="overflow-x-auto">
                                            <div className="flex px-6 pb-6 min-w-max">
                                                {columns.map((column, index) => (
                                                    <div key={index} className="flex flex-col">
                                                        {column.map((slot, idx) => (
                                                            <div
                                                                key={idx}
                                                                className="bg-SecondaryBtnColor hover:bg-SecondaryHoverBtnColor cursor-pointer py-2 px-8 md:px-12 lg:px-20 mb-3 mr-3 text-center whitespace-nowrap"
                                                            >
                                                                <span className="interFonts text-base font-medium text-color0E0E0E">{slot}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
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

export default SchedulingAppointment;