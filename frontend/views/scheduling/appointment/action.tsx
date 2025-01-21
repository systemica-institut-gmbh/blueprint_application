import { Fragment, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/router";
import { AxiosError } from "axios";
import dayjs, { Dayjs } from "dayjs";
import InviterInfo from "../user/inviterInfo";
import { getAvailableSlotsByDateService, getBookingDataByTokenService } from "services/calDav/calDavService";
import { themeMessages } from "@shared/constants";
import CalenderBasic from "@blueprint/frontend/components/calendar/calendarBasic";
import H1 from "@blueprint/frontend/components/h1/h1";
import H3 from "@blueprint/frontend/components/h3/h3";
import SchedulingCard from "@blueprint/frontend/components/schedulingCard/schedulingCard";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";

// Interface for the props of AppointmentAction component
interface AppointmentActionProps {
    action: number; // 4 for confirmed, 3 for reschedule, 2 for cancel
    submitted: boolean; // Whether the form has been submitted
    schedulingData: any; // The scheduling data object
    bookingData: any; // The booking data object
    renderButton?: () => JSX.Element | null; // Function that renders the button
    getbookingCallBack?: (data: any) => void; // Callback to handle the booking data
    handleSubmit?: (timeSlot: string, date: Dayjs | null) => void; // Handle submission of selected time slot and date
}

/**
 * AppointmentAction component handles appointment-related actions such as rescheduling, canceling, and confirming an appointment.
 * It allows users to select a new date and time for rescheduling, display the booking details, and confirm the appointment.
 *
 * @param {AppointmentActionProps} props - The props for the AppointmentAction component.
 */
const AppointmentAction: React.FC<AppointmentActionProps> = ({
    action,
    submitted,
    schedulingData,
    bookingData,
    renderButton,
    getbookingCallBack,
    handleSubmit
}) => {
    const router = useRouter();
    const { token } = router.query; // token: string | string[] | undefined

    const [date, setDate] = useState<Dayjs | null>(null); // State to store selected date
    const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>(""); // State to store selected time slot
    const [timeSlots, setTimeSlots] = useState<string[]>([]); // State to store available time slots

    const today = useMemo(() => dayjs(), []); // Current date
    const formattedDate = date ? date.format('dddd, DD.MM.YYYY') : ""; // Format the selected date for display

    /**
     * Handles changes to the selected date.
     * @param {Dayjs | null} newValue - The new selected date.
     */
    const handleDateChange = async (newValue: Dayjs | null) => {
        if (action === 3) {
            const userAvailability = bookingData?.creatorDetails?.availability;
            if (!newValue || !userAvailability || !bookingData?.serviceId?.serviceDuration) {
                return; // Return if no new date or necessary data
            }

            try {
                const payload = {
                    serviceId: bookingData?.serviceId?._id?.toString() || "",
                    date: newValue?.toDate() || null,  // Convert Dayjs to Date
                };

                // Fetch available time slots for the new date
                const response = await getAvailableSlotsByDateService(payload);
                if (response.status === 200) {
                    const responseData = response.data.data;
                    setDate(newValue);
                    if (newValue.isSame(bookingData?.date, 'day') && bookingData?.startTime) {
                        // If the date is the same, include the selected time slot in the sorted list of time slots
                        const sortedSlots = responseData.concat(bookingData?.startTime).sort();
                        setTimeSlots(sortedSlots);
                        return; // Do nothing if the date hasn't changed
                    }
                    setTimeSlots(responseData); // Set new available time slots
                }
            } catch (error) {
                // Handle any errors using the error response handler
                errorResponseApiHandler(error as AxiosError, router);
            }
        }
    };

    /**
     * Fetch booking details using the provided token.
     * @param {string} id - The token representing the booking.
     */
    const getBookingDetails = async (id: string) => {
        try {
            const response = await getBookingDataByTokenService(id);
            if (response.status == 200) {
                const responseData = response.data.data;
                const formattedDate = responseData.date ? dayjs(responseData.date) : null;
                getbookingCallBack && getbookingCallBack(responseData); // Invoke callback if provided
                setSelectedTimeSlot(responseData.startTime); // Set selected time slot
                setDate(formattedDate || today); // Set date to formatted date or today
            }
        } catch (error) {
            // Handle any errors using the error response API handler
            errorResponseApiHandler(error as AxiosError, router);
        }
    };

    const columns = [];
    if (action === 3) {
        // Splitting time slots into columns for display
        for (let i = 0; i < timeSlots.length; i += 5) {
            columns.push(timeSlots.slice(i, i + 5));
        }
    }

    // Effect hook to handle date selection when the booking data is updated
    useEffect(() => {
        if (bookingData?.date && action === 3) {
            handleDateChange(dayjs(bookingData?.date)); // Update available slots when date changes
        }
    }, [bookingData?.date]);

    // Effect hook to fetch booking details when the token is provided
    useEffect(() => {
        if (typeof token === "string" && action !== 1) {
            getBookingDetails(token); // Fetch booking details using the token
        }
    }, [token]);
    console.log('action', action)
    console.log('schedulingData', schedulingData)
    return (
        <Fragment>
            {bookingData &&
                <Fragment>
                    <H1 className="!text-[32px] !leading-[38px] !font-semibold"
                        text={
                            action === 1
                                ? themeMessages.ConfirmBooking
                                : action === 2
                                    ? themeMessages.CancelBooking
                                    : action === 4
                                        ? themeMessages.ConfirmedBooking
                                        : action === 3
                                            ? themeMessages.ChangeAppointment
                                            : themeMessages.ConfirmBooking
                        }
                    />

                    <H3 className="md:w-1/3 !text-color0E0E0E !font-medium pt-6"
                        text={
                            (action === 1 || action === 4)
                                ? (action === 1
                                    ? themeMessages.SuccessBooking
                                    : themeMessages.ConfirmedBookingMessage)
                                : (action === 2
                                    ? themeMessages.CancelBookingMessage
                                    : action === 3
                                        ? themeMessages.SelectNewDate
                                        : themeMessages.SuccessBooking)
                        }
                    />

                    {!submitted && action === 3 &&
                        <div className="flex items-start justify-start w-full pt-12">
                            <div className="flex flex-col md:flex-row border border-colorD6D8DC w-full">
                                <div className="border-colorD6D8DC md:border-r w-full lg:w-1/3">
                                    <CalenderBasic
                                        value={date ? dayjs(date) : today}
                                        onChange={handleDateChange} // Handle date change
                                        minDate={today} // Disable past dates
                                        disabledDaysOfWeek={!bookingData?.creatorDetails?.scheduling?.availableOnWeekend ? [5, 6] : null} // Disable weekends if not available
                                        disableHighlightToday // Disable highlight for today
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
                                                            onClick={() => { setSelectedTimeSlot(slot); handleSubmit && handleSubmit(slot, date) }}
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
                    }

                    {((action === 1) || (action === 4) || (!submitted && action === 2) || (submitted && action === 3)) &&
                        <div className="pt-12">
                            {schedulingData?.slot?.date && schedulingData?.slot?.startTime &&
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                    <SchedulingCard cardsData={[{
                                        id: schedulingData?.user?._id?.toString(),
                                        title: bookingData?.serviceId?.serviceTitle,
                                        description: bookingData?.serviceId?.serviceDescription,
                                        duration: `${String(bookingData?.serviceId?.serviceDuration)} Minuten`,
                                        cost: `${String(bookingData?.serviceId?.serviceCost)} EUR`,
                                        address: `${bookingData?.serviceId?.serviceStreet}, ${bookingData?.serviceId?.servicePincode} ${bookingData?.serviceId?.servicePlace}`,
                                        date: schedulingData.slot.date ? dayjs(schedulingData.slot.date).format("DD.MM.YYYY") : "",
                                        time: `${schedulingData.slot.startTime} - ${schedulingData.slot.endTime} Uhr`
                                    }]} renderButton={renderButton} />
                                </div>
                            }
                        </div>
                    }
                    <InviterInfo userData={bookingData.creatorDetails} />
                </Fragment>
            }
        </Fragment>
    );
};

export default AppointmentAction;