import { useCallback, useContext, useEffect, useState } from "react";
import { AxiosError } from "axios";
import { useRouter } from "next/router";
import SchedulingMenus from "../menus";
import { AuthContext } from "context/auth.context";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";
import ServiceSelection from "views/scheduling/weeklyPlan/serviceSelection";
import { createAvailabilityService, getAllCalDavsByCreatorService } from "services/calDav/calDavService";
import { Events, ServiceObject, TimeRangeData } from "@shared/interfaces/calDavInterface";
import CalendarWeeklyScheduler from "@blueprint/frontend/components/calendar/calendarWeeklyScheduler";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import H2 from "@blueprint/frontend/components/h2/h2";
import { getDayFromDate } from "@blueprint/shared/utils/getDayFromDate"
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { getDateFromDay } from "@blueprint/shared/utils/getDateFromDay";
import { weekDayIndexMap } from "@blueprint/shared/utils/weekDayIndexMap";
import { themeMessages } from "@shared/constants";

/**
 * WeeklyPlan component is responsible for displaying the scheduling calendar and handling the service selection process.
 * It allows users to select time slots for appointments and confirm the services offered during those times.
 * 
 * @returns {JSX.Element} The rendered WeeklyPlan component.
 */
const WeeklyPlan = () => {
    const router = useRouter(); // Initialize the router for navigation
    const { state: AuthState, dispatch: AuthDispatch } = useContext(AuthContext) || {
        state: { userData: null }, // Default state for authentication context
        dispatch: () => { }, // Default dispatch function
    };

    // State hooks
    const [open, setOpen] = useState(false); // Controls visibility of the service selection modal
    const [selectedServicesData, setSelectedServicesData] = useState<TimeRangeData | null>(null); // Stores selected time range data
    const [selectedServices, setSelectedServices] = useState<ServiceObject[]>([]); // Stores selected service IDs
    const [events, setEvents] = useState<Events[]>([]); // Stores the list of events
    const [servicesList, setServicesList] = useState<ServiceObject[]>([]) // List of available services for selection
    const [errorMessage, setErrorMessage] = useState<string>("") // error message for service list

    const scheduling = AuthState?.userData?.scheduling // Retrieves scheduling settings from user data

    // Handles the selection of a time range in the calendar.
    const handleTimeRangeSelection = (data: TimeRangeData) => {
        if (data.startTime === data.endTime && data.startDate === data.endDate) {
            return false; // Prevents selection if start and end times/dates are the same
        }
        setOpen(true); // Open the modal to confirm services
        setSelectedServicesData(data); // Store the selected time range data
    };

    // Handles the confirmation of the selected time range and services.
    const agreeModel = async () => {
        try {
            if (selectedServicesData && selectedServices?.length > 0) {
                // Prepare payload with selected time range and services
                const payload = {
                    newAvailability: {
                        day: selectedServicesData?.startDate && getDayFromDate(selectedServicesData?.startDate) || "",
                        startTime: selectedServicesData.startTime || "",
                        endTime: selectedServicesData.endTime || "",
                        services: selectedServices.map(item => item._id)
                    }
                };
                const response = await createAvailabilityService(AuthState?.userData?._id, payload); // Send request to save availability
                if (response?.status === 200) {
                    const responseData = response?.data?.data;
                    // Display success message and update local storage
                    toast.custom(<Toast message={response?.data?.message} />);
                    localStorage.setItem(`${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-user-data`, JSON.stringify(responseData));

                    // Dispatch action to update authentication state
                    AuthDispatch({
                        type: "LOGIN", // Action type for logging in
                        payload: {
                            isLoggedin: true, // Set logged-in status to true
                            userData: responseData, // Store user data
                            roleData: responseData?.roleId, // Store role data
                        },
                    });

                    setOpen(false); // Close the modal
                    setSelectedServicesData(null); // Clear selected time range data
                    setSelectedServices([]); // Clear selected services
                }
            } else {
                setErrorMessage(themeMessages.SelectOneService);
            }
        } catch (error) {
            // Handles any errors and passes them to the error handler
            errorResponseApiHandler(error as AxiosError, router);
        }
    };

    // Closes the service selection modal without taking any action.
    const closeModel = () => {
        setSelectedServices([]); // Clear selected services
        setSelectedServicesData(null); // Clear selected time range data
        setOpen(false); // Close the modal
    };

    // Handles the toggling of services in the service selection modal.
    const handleServiceChange = (e: React.ChangeEvent<HTMLInputElement>, item: ServiceObject) => {
        const isChecked = e?.target?.checked; // Determine if the checkbox was checked or unchecked

        setSelectedServices((prev) => {
            if (isChecked) {
                // Add the entire service object to the selected list if not already selected
                if (!prev.some(service => service._id === item._id)) {
                    return [...prev, item];
                }
                return prev;
            } else {
                // Remove the service object from the selected list if unchecked
                return prev.filter(service => service._id !== item._id);
            }
        });
    };

    // Fetches the list of services from the server.
    const fetchServices = useCallback(async () => {
        try {
            const response = await getAllCalDavsByCreatorService(AuthState?.userData?._id); // Get events by creator
            if (response?.status === 200) {
                const responseData = response?.data?.data;
                setServicesList(responseData.list); // Populate services list with the response data
            }
        } catch (error) {
            errorResponseApiHandler(error as AxiosError, router); // Handle any errors
        }
    }, [AuthState?.userData?._id]);

    useEffect(() => {
        if (AuthState?.userData?._id) {
            fetchServices(); // Fetch services when user data is available
            setErrorMessage("")
        }
    }, [AuthState?.userData?._id]);

    // Effect hook to update events whenever availability or services list changes
    useEffect(() => {
        if (!AuthState?.userData?.availability?.length) return; // Skip if no availability data is present

        const weekStartDate = getDateFromDay(); // Get the start date of the week

        // Map through the availability slots and format them into event objects
        const events = AuthState.userData.availability.map((slot: {
            day: string;
            startTime: string;
            endTime: string;
            services: string[];
            _id: string;
        }) => {
            const dayIndex = weekDayIndexMap[slot.day]; // Get the index of the day
            if (dayIndex === undefined) throw new Error(`Invalid day: ${slot.day}`);

            const dateForDay = new Date(weekStartDate); // Create a new date object for the specific day
            dateForDay.setDate(weekStartDate.getDate() + dayIndex); // Set the date based on the day index

            const textTitle = servicesList
                .filter((service) => slot.services.includes(service._id)) // Filter services that match the slot
                .map((service) => service.serviceTitle) // Get the titles of the selected services
                .join("<br />"); // Join titles with a line break

            return {
                date: dateForDay.toISOString().split("T")[0], // Format the date
                startTime: slot.startTime, // Set the start time
                endTime: slot.endTime, // Set the end time
                color: "Primary", // Set the event color
                text: textTitle, // Set the event text with the services
                _id: slot._id // Set the event ID
            };
        });
        setEvents(events as Events[]); // Update the events state with the formatted events
    }, [AuthState?.userData?.availability, servicesList]);

    return (
        <PrivateRoute allowedRoles={[1, 2, 3] /* Admin, super admin, and User roles have access to this route */}>
            <AdminLayout>
                {!open && (
                    <>
                        <div className="main-content r-margin" style={{ minHeight: "unset" }}>
                            <Breadcrumbs
                                breadcrumbs={[
                                    { href: "/app/scheduling/calendar", text: "Terminplanung" },
                                    { href: "", text: "Terminangebote" }
                                ]}
                            />
                            <SchedulingMenus />
                            <div className="flex justify-between items-center xs:mb-4 sm:mb-7 mt-4">
                                <H2 text="Wochenplan" className="xs:!text-xl sm:!text-C28 !text-color0E0E0E" />
                            </div>
                        </div>
                        <CalendarWeeklyScheduler
                            daysCount={scheduling?.availableOnWeekend ? 7 : 5}
                            startTime={scheduling?.startTime || "07:00"}
                            endTime={scheduling?.endTime || "19:00"}
                            duration={60}
                            events={events}
                            timeRangeSelector={{
                                enabled: true,
                                bgColor: "Primary", // Set background color for time range selector
                                onMouseUpCallback: handleTimeRangeSelection, // Handle selection on mouse up
                            }}
                            options={{
                                highlightToday: false,
                                displayDateRangeTitle: false,
                                showTodayButton: false,
                                showWeekNavigationButtons: false,
                                dayFormat: "long"
                            }}
                            tableClass="removeMargin"
                        />
                    </>
                )}

                <ServiceSelection
                    open={open}
                    servicesList={servicesList}
                    selectedServices={selectedServices}
                    handleServiceChange={handleServiceChange}
                    agreeModel={agreeModel}
                    closeModel={closeModel}
                    errorMessage={errorMessage}
                />
            </AdminLayout>
        </PrivateRoute>
    );
};

export default WeeklyPlan;
