"use client";

import { useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AxiosError } from "axios";
import SchedulingMenus from "../menus";
import { AuthContext } from "context/auth.context";
import { deleteAppointmentBookingService, getAllBookingsByUserService } from "services/calDav/calDavService";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import { AdminLayout } from "@blueprint/frontend/components/layout/layout";
import PrivateRoute from "@blueprint/frontend/components/privateRoute/privateRoute";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import CalendarWeeklyScheduler from "@blueprint/frontend/components/calendar/calendarWeeklyScheduler";
import { Events } from "@shared/interfaces/calDavInterface";
import Confirmation from "@blueprint/frontend/components/confirmation/confirmation";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";

// Correct type definition for BookingList
type BookingList = {
    date: string;
    startTime: string;
    endTime: string;
    color: "Primary" | "Secondary" | "Success" | "Warning" | "Error" | "Info"; // Literal types for color
    text: React.ReactNode;
};

/**
 * Calendar component that displays a weekly calendar with booking information.
 * It fetches bookings for the authenticated user based on a selected date range
 * and displays them in a calendar view with color coding for past, current, and future bookings.
 */
const Calendar = () => {
    const router = useRouter();

    // Get the user data from the authentication context
    const { state: AuthState } = useContext(AuthContext) || { state: { userData: null } };

    const [bookingList, setBookingList] = useState([]); // Define as an empty array to start
    const [events, setEvents] = useState<BookingList[]>([]); // Define the events state with BookingList type
    const [date, setDate] = useState<{ startDate: Date | null, endDate: Date | null }>({
        startDate: null,
        endDate: null,
    });
    const [deleteData, setDeleteData] = useState<{ open: boolean, data: Events | null }>({ open: false, data: null }); // delete data

    // Fetches all bookings for the authenticated user within the specified date range.
    const getAllBookings = async () => {
        try {
            if (date?.startDate && date?.endDate) {
                // Convert Dates to ISO string format or YYYY-MM-DD format
                const startDateStr = date.startDate.toISOString().split("T")[0]; // YYYY-MM-DD format
                const endDateStr = date.endDate.toISOString().split("T")[0]; // YYYY-MM-DD format

                const creatorId = AuthState.userData._id;
                const response = await getAllBookingsByUserService(creatorId, startDateStr, endDateStr);

                if (response.status === 200) {
                    const responseData = response.data.data;
                    setBookingList(responseData.list);
                }
            }
        } catch (error) {
            errorResponseApiHandler(error as AxiosError, router);
        }
    };

    // Runs on mount and whenever the date or user data changes.
    useEffect(() => {
        if (AuthState.userData._id && date?.startDate && date?.endDate) {
            getAllBookings();
        }
    }, [AuthState.userData._id, date]); // Trigger on change of date

    // Transforms the booking data into a format suitable for the calendar scheduler.
    useEffect(() => {
        if (bookingList?.length > 0) {
            const today = new Date(); // Set today's date (adjust as needed)

            const transformedAppointments = bookingList
                .map((appointment: any) => {
                    if (appointment?.externalUserId) {
                        // Extract the date in "YYYY-MM-DD" format
                        const appointmentDate = appointment.date.split("T")[0];
                        // Convert the string date to a Date object for comparison
                        const appointmentDateObj = new Date(appointmentDate);
                        // Determine the color based on the date comparison
                        let color: "Primary" | "Secondary" | "Success" | "Warning" | "Error" | "Info" = "Primary"; // Default color

                        // Strip time from both dates by setting the time to 00:00:00
                        const todayStartOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
                        const appointmentStartOfDay = new Date(
                            appointmentDateObj.getFullYear(),
                            appointmentDateObj.getMonth(),
                            appointmentDateObj.getDate()
                        );

                        if (appointmentStartOfDay < todayStartOfDay) {
                            color = "Warning"; // Past date
                        } else if (
                            appointmentStartOfDay.getTime() === todayStartOfDay.getTime()
                        ) {
                            color = "Primary"; // Today's date
                        } else {
                            color = "Success"; // Future date
                        }

                        // Return the transformed appointment object with the assigned color
                        return {
                            date: appointmentDate, // Date in "YYYY-MM-DD" format
                            startTime: appointment.startTime,
                            endTime: appointment.endTime,
                            token: appointment.token,
                            color: color,  // Assigned color
                            text: `<div>${appointment.serviceId.serviceTitle} ${appointment.externalUserId.firstName} ${appointment.externalUserId.lastName} ${appointment.externalUserId.cipher}</div>`,
                            tooltip: `<div>${appointment.serviceId.serviceTitle}<br/>${appointment.externalUserId.firstName} ${appointment.externalUserId.lastName}<br/>${appointment.externalUserId.cipher}</div>`,  // JSX element for text
                        };
                    }
                    // Return undefined for cases where externalUserId is not present
                    return undefined;
                })
                .filter((appointment) => appointment !== undefined);  // Remove undefined entries

            // Set the state with the filtered appointments
            setEvents(transformedAppointments);

        }
    }, [bookingList]);

    // Callback to handle week change in the calendar.
    const handleWeekChangeCallback = (startDay: Date, lastDay: Date) => {
        setDate({
            startDate: startDay,
            endDate: lastDay
        });
    };

    // Handle delete callback
    const deleteCallback = (data: Events) => {
        setDeleteData({ open: true, data: data });
    };

    // Handle the confirmation of deleting availability
    const deleteAgreeModel = async () => {
        try {
            if (deleteData?.data?.token) {
                const response = await deleteAppointmentBookingService(deleteData?.data?.token)
                if (response.status === 200) {
                    getAllBookings();
                    // Display success message and update local storage
                    toast.custom(<Toast message={response?.data?.message} />);
                    deleteCloseModel()
                }
            }
        } catch (error) {
            // Handles any errors and passes them to the error handler
            errorResponseApiHandler(error as AxiosError, router);
        }
    };

    // Handle the close of delete modal
    const deleteCloseModel = () => {
        setDeleteData({ open: false, data: null })
    };
    return (
        <PrivateRoute allowedRoles={[1, 2, 3]}>
            <AdminLayout>
                {!deleteData.open &&
                    <>
                        <div className="main-content r-margin" style={{ minHeight: "unset", height: "unset" }}>
                            <Breadcrumbs breadcrumbs={[{ href: "/app/scheduling/calendar", text: "Terminplanung" }, { href: "", text: "Terminangebote" }]} />
                            <SchedulingMenus />
                        </div>

                        <CalendarWeeklyScheduler
                            daysCount={6}
                            startTime="07:00"
                            endTime="19:00"
                            duration={60}
                            events={events}  // Pass the events array here
                            weekChangeCallback={handleWeekChangeCallback}  // Pass callback here
                            tableClass="removeMargin"
                            actions={{ deleteCallback: deleteCallback }}
                        />
                    </>
                }

                {deleteData.open && (
                    <Confirmation title="Aktion überprüfen" subTitle="Bitte überprüfen Sie Ihre Aktion. Die von Ihnen beabsichtigte Aktion kann nicht rückgängig gemacht werden." handleClose={deleteCloseModel}
                        handleSubmit={deleteAgreeModel} />
                )}
            </AdminLayout>
        </PrivateRoute>
    );
};

export default Calendar;