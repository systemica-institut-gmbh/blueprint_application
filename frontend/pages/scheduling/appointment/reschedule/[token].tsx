import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import CalenderBasic from "@blueprint/frontend/components/calendar/calendarBasic";
import H1 from "@blueprint/frontend/components/h1/h1";
import H3 from "@blueprint/frontend/components/h3/h3";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { IAppointment, ICalDav, UpdateAppointmentBookingPayload } from "@blueprint/shared/interfaces/calDavInterface";
import { UserAll } from "@blueprint/shared/interfaces/userInterface";
import { AxiosError } from "axios";
import { SchedulingLayout } from "components/layout/layout";
import dayjs, { Dayjs } from "dayjs";
import { useRouter } from "next/router";
import { useContext, useEffect, useMemo, useState } from "react";
import 'dayjs/locale/de';
import { getAvailableSlotsByDateService, getBookingDataByTokenService, updateAppointmentBookingService } from "services/calDav/calDavService";
import InviterInfo from "views/scheduling/user/inviterInfo";
import { SchedulingContext } from "context/scheduling.context";
import SchedulingCard from "@blueprint/frontend/components/schedulingCard/schedulingCard";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";

// Set the locale to German
dayjs.locale('de');
const RescheduleAppointment = () => {
    const router = useRouter();
    const { token } = router.query; // token: string | string[] | undefined

    const today = useMemo(() => dayjs(), []);

    const [bookingData, setBookingData] = useState<{ creatorDetails: UserAll, serviceId: ICalDav, date: Dayjs | null; startTime: string, _id: string }>();

    const [date, setDate] = useState<Dayjs | null>(null);

    const [timeSlots, setTimeSlots] = useState<string[]>([])

    const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("");

    const [submitted, setSubmitted] = useState<boolean>(false)
    const [confirmed, setConfirmed] = useState<boolean>(false)

    // Context for scheduling state and dispatch
    const { state: schedulingState, dispatch: SchedulingDispatch } = useContext(SchedulingContext) || {
        state: {},
        dispatch: () => { },
    };

    const [finalData, setFinalData] = useState(schedulingState);

    const handleSubmit = async () => {
        if (selectedTimeSlot && date && token) {
            const serviceDuration = bookingData?.serviceId?.serviceDuration || 0;
            const yesterday = dayjs().subtract(1, "day").format("YYYY-MM-DD");
            const endTime = dayjs(`${yesterday}T${selectedTimeSlot}`).add(serviceDuration, "minute").format("HH:mm");

            // Make sure payload structure matches the expected state
            const payload = {
                slot: {
                    date: date?.toDate() || null,  // Ensure date is non-null
                    startTime: selectedTimeSlot,
                    endTime: endTime
                }
            };

            // Dispatching the action
            SchedulingDispatch({
                type: "SCHEDULING_DATA",
                payload: payload,
            });

            // Update finalData state with the new slot data
            setFinalData({ ...schedulingState, slot: payload.slot });

            setSubmitted(true);
        }
    }

    // Handles changes to the selected date.
    const handleDateChange = async (newValue: Dayjs | null) => {
        const userAvailability = bookingData?.creatorDetails?.availability
        if (!newValue || !userAvailability || !bookingData?.serviceId?.serviceDuration) {
            return;
        }

        try {
            const payload = {
                serviceId: bookingData?.serviceId?._id?.toString() || "",
                date: newValue?.toDate() || null,  // Convert Dayjs to Date
            };

            const response = await getAvailableSlotsByDateService(payload);
            if (response.status === 200) {
                const responseData = response.data.data
                setDate(newValue);
                if (newValue.isSame(bookingData?.date, 'day') && bookingData?.startTime) {
                    // If the date is the same, include the selected time slot in the sorted list of time slots
                    const sortedSlots = responseData.concat(bookingData?.startTime).sort();
                    setTimeSlots(sortedSlots);
                    return; // Do nothing if the date hasn't changed
                }
                setTimeSlots(responseData)

            }
        } catch (error) {
            // Handle any errors using the error response handler
            errorResponseApiHandler(error as AxiosError, router);
        }
    };

    // Function to fetch booking details
    const getBookingDetails = async (id: string) => {
        try {
            const response = await getBookingDataByTokenService(id);
            if (response.status == 200) {
                const responseData = response.data.data
                const formattedDate = responseData.date ? dayjs(responseData.date) : null;
                setBookingData(responseData)
                setSelectedTimeSlot(responseData.startTime)
                setDate(formattedDate || today);
                console.log("Booking details:", responseData); // Handle the response data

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

    useEffect(() => {
        if (bookingData?.date) {
            handleDateChange(dayjs(bookingData?.date))
        }
    }, [bookingData?.date]);

    const formattedDate = date ? date.format('dddd, DD.MM.YYYY') : "";

    // Splitting time slots into columns
    const columns = [];
    for (let i = 0; i < timeSlots.length; i += 5) {
        columns.push(timeSlots.slice(i, i + 5));
    }

    const handleConfirm = async () => {
        try {
            if (finalData?.user?._id && token && bookingData?._id) {
                const payload: UpdateAppointmentBookingPayload = {
                    token: token.toString(),
                    bookingId: bookingData?._id.toString(),
                    date: finalData.slot?.date || null,
                    startTime: finalData.slot?.startTime || "",
                    endTime: finalData.slot?.endTime || "",
                };
                const response = await updateAppointmentBookingService(payload);
                if (response.status === 200) {
                    setConfirmed(true)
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

    // Renders a button component with "Auswählen" (Select) text.
    const renderButton = () => (
        <div className="flex gap-4">
            <ButtonSecondary
                type="button"
                text="Auswählen"
                classes="w-full"
                aria-label="Auswählen"
                onClick={() => setSubmitted(false)}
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

    return (
        <>
            {bookingData &&
                <SchedulingLayout>
                    <H1 text={!submitted ? "Terminvereinbarung ändern" : "Terminbuchung bestätigen"} className="!text-[32px] !leading-[38px] !font-semibold" />
                    <H3 text={!submitted ? "Wählen Sie ein neues Datum und eine neue Uhrzeit für Ihren Termin." : `Ihr Termin wurde erfolgreich vereinbart.`} className="md:w-1/3 !text-color0E0E0E !font-medium pt-6" />

                    {!submitted ?
                        <>
                            <div className="flex items-start justify-start w-full pt-12">
                                <div className="flex flex-col md:flex-row border border-colorD6D8DC w-full">
                                    <div className="border-colorD6D8DC md:border-r w-full lg:w-1/3">
                                        <CalenderBasic
                                            value={date ? dayjs(date) : today}
                                            onChange={handleDateChange}
                                            minDate={today}
                                            disabledDaysOfWeek={!bookingData?.creatorDetails?.scheduling?.availableOnWeekend ? [5, 6] : null}
                                            disableHighlightToday
                                        />

                                    </div>
                                    <div className="w-full overflow-hidden">
                                        <H3 text={formattedDate} className="!text-color3C3C3C !text-lg !font-semibold pt-6 mb-4 px-6" />

                                        <div className="overflow-x-auto">
                                            <div className="flex px-6 pb-6 min-w-max">
                                                {columns.map((column, index) => (
                                                    <div key={index} className="flex flex-col">
                                                        {column.map((slot, idx) => (
                                                            <div
                                                                key={idx}
                                                                className={`${selectedTimeSlot === slot && date && date.isSame(bookingData?.date, 'day') ? "bg-SecondaryHoverBtnColor" : "bg-SecondaryBtnColor "} hover:bg-SecondaryHoverBtnColor cursor-pointer py-2 px-8 md:px-12 lg:px-20 mb-3 mr-3 text-center whitespace-nowrap`}
                                                                onClick={() => setSelectedTimeSlot(slot)}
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
                            <div className="pt-8 grid grid-cols-12">
                                <div className="col-span-6 text-left">
                                    <ButtonSecondary
                                        type="button"
                                        text="Zurück"
                                        classes="w-28"
                                        onClick={() => { router.back() }}
                                    />
                                </div>
                                <div className="col-span-6 text-right">
                                    <ButtonPrimary
                                        type="button"
                                        text="Bestätigen"
                                        classes="w-28 ml-6"
                                        disabled={!selectedTimeSlot || !date || (date.isSame(bookingData?.date, 'day') && selectedTimeSlot === bookingData.startTime)}
                                        onClick={handleSubmit}
                                    />
                                </div>
                            </div>
                        </>
                        :
                        <div className="pt-12">
                            {finalData?.slot?.date && finalData?.slot?.startTime &&
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                    <SchedulingCard cardsData={[{
                                        id: finalData?.user?._id?.toString(),
                                        description: bookingData?.serviceId?.serviceDescription,
                                        duration: `${String(bookingData?.serviceId?.serviceDuration)} Minuten`,
                                        cost: `${String(bookingData?.serviceId?.serviceCost)} EUR`,
                                        address: `${bookingData?.serviceId?.serviceStreet}, ${bookingData?.serviceId?.servicePincode} ${bookingData?.serviceId?.servicePlace}`,
                                        date: finalData.slot.date ? dayjs(finalData.slot.date).format("DD.MM.YYYY") : "",
                                        time: `${finalData.slot.startTime} - ${finalData.slot.endTime} Uhr`
                                    }]} renderButton={!confirmed ? renderButton : () => null} />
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