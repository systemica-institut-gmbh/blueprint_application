"use client";

import { useCallback, useContext, useEffect, useState } from "react";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import dayjs from "dayjs";
import SchedulingMenus from "../menus";
import AppBreadcrumbs from "components/breadCrumbs/breadCrumbs";
import { createAvailabilityService, deleteUserSchedulingService, getAllCalDavsByCreatorService, updateUserSchedulingService } from "@blueprint/frontend/services/calDav/calDavService";
import { Events, ServiceObject, TimeRangeData } from "@blueprint/shared/interfaces/calDavInterface";
import { themeMessages } from "@blueprint/shared/constants";
import CalendarWeeklyScheduler from "@blueprint/frontend/components/calendar/calendarWeeklyScheduler";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import H2 from "@blueprint/frontend/components/h2/h2";
import { getDayFromDate } from "@blueprint/shared/utils/datetime";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { getDateFromDay, weekDayIndexMap } from "@blueprint/shared/utils/datetime";
import Confirmation from "@blueprint/frontend/components/confirmation/confirmation";
import TimePickerInput from "@blueprint/frontend/components/timePicker/timePicker";
import PrivateRoute from "components/privateRoute/privateRoute";
import { AdminLayout } from "components/layout/layout";
import ServiceSelection from "views/scheduling/weeklyPlan/serviceSelection";
import { AuthContext } from "context/auth.context";

interface UserAvailability {
    _id?: string; // optional, only for existing availabilities
    day: string; // e.g., "Monday", "Tuesday", etc.
    startTime: string; // format: "HH:mm", e.g., "09:00"
    endTime: string;   // format: "HH:mm", e.g., "17:00"
    services: string[]; // array of service IDs (as strings)
}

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
    const [serviceOpen, setServiceOpen] = useState(false); // Controls visibility of the service selection modal
    const [selectedServicesData, setSelectedServicesData] = useState<TimeRangeData | null>(null); // Stores selected time range data
    const [selectedServices, setSelectedServices] = useState<ServiceObject[]>([]); // Stores selected service IDs
    const [events, setEvents] = useState<Events[]>([]); // Stores the list of events
    const [servicesList, setServicesList] = useState<ServiceObject[]>([]); // List of available services for selection
    const [serviceErrorMessage, setServiceErrorMessage] = useState<string>(""); // error message for service list
    const [deleteData, setDeleteData] = useState<{ open: boolean, data: Events | null }>({ open: false, data: null }); // delete data
    const [editData, setEditData] = useState<{ open: boolean, data: Events | null, startTime: string | null, endTime: string | null }>({ open: false, data: null, startTime: null, endTime: null }); // edit data

    const scheduling = AuthState?.userData?.scheduling // Retrieves scheduling settings from user data

    // Handles the selection of a time range in the calendar.
    const handleTimeRangeSelection = (data: TimeRangeData) => {
        if (data.startTime === data.endTime && data.startDate === data.endDate) {
            return false; // Prevents selection if start and end times/dates are the same
        }
        setServiceOpen(true); // Open the modal to confirm services
        setSelectedServicesData(data); // Store the selected time range data
    };

    // Handles the confirmation of the selected time range and services.
    const serviceAgreeModel = async () => {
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

                    setServiceOpen(false); // Close the modal
                    setSelectedServicesData(null); // Clear selected time range data
                    setSelectedServices([]); // Clear selected services
                }
            } else {
                if (servicesList?.length > 0) {
                    setServiceErrorMessage(themeMessages.SelectOneService);
                } else {
                    setServiceErrorMessage(themeMessages.CreateOneService);
                }
            }
        } catch (error) {
            // Handles any errors and passes them to the error handler
            errorResponseApiHandler(error as AxiosError, router);
        }
    };

    // Closes the service selection modal without taking any action.
    const serviceCloseModel = () => {
        setSelectedServices([]); // Clear selected services
        setSelectedServicesData(null); // Clear selected time range data
        setServiceOpen(false); // Close the modal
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

    // Handle edit callback
    const editCallback = (data: Events) => {
        setEditData({ open: true, data: data, startTime: data.startTime, endTime: data.endTime });
        setDeleteData({ open: false, data: null });
        if (data?.services && Array.isArray(data.services)) {
            const selected: ServiceObject[] = []; // Explicitly set type to string[]
            servicesList.forEach((service) => {
                if (data?.services?.includes(service._id)) { // Ensure `services` is an array
                    selected.push(service);
                }
            });
            setSelectedServices(selected);
        }
    };

    // Handle delete callback
    const deleteCallback = (data: Events) => {
        setEditData({ open: false, data: null, startTime: null, endTime: null })
        setDeleteData({ open: true, data: data })
    };

    // Handle close of edit modal
    const editCloseModel = () => {
        setEditData({ open: false, data: null, startTime: null, endTime: null })
        serviceCloseModel()
    };

    // Handle the confirmation of editing availability
    const editAgreeModel = async () => {
        try {
            const payload = {
                id: editData?.data?._id || "",
                startTime: editData?.startTime || "",
                endTime: editData?.endTime || "",
                services: selectedServices.map(item => item._id)
            };
            const response = await updateUserSchedulingService(payload)
            if (response.status == 200) {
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
                setEditData({ open: false, data: null, startTime: null, endTime: null })
                serviceCloseModel()
            }
        } catch (error) {
            // Handles any errors and passes them to the error handler
            errorResponseApiHandler(error as AxiosError, router);
        }
    };

    // Handle the close of delete modal
    const deleteCloseModel = () => {
        setDeleteData({ open: false, data: null })
        serviceCloseModel()
    };

    // Handle the confirmation of deleting availability
    const deleteAgreeModel = async () => {
        try {
            if (deleteData?.data?._id) {
                const response = await deleteUserSchedulingService(deleteData?.data?._id)
                if (response.status === 200) {
                    const responseData = response?.data?.data;
                    // Display success message and update local storage
                    toast.custom(<Toast message={response?.data?.message} />);
                    setDeleteData({ open: false, data: null })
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

                }
            }
        } catch (error) {
            // Handles any errors and passes them to the error handler
            errorResponseApiHandler(error as AxiosError, router);
        }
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
            setServiceErrorMessage("")
        }
    }, [AuthState?.userData?._id]);

    // Effect hook to update events whenever availability or services list changes
    useEffect(() => {
        if (!AuthState?.userData?.availability?.length) return; // Skip if no availability data is present

        const weekStartDate = getDateFromDay(); // Get the start date of the week

        // Map through the availability slots and format them into event objects
        const events = AuthState.userData.availability.map((slot: UserAvailability) => {
            const dayIndex = weekDayIndexMap[slot.day]; // Get the index of the day
            if (dayIndex === undefined) throw new Error(`Invalid day: ${slot.day}`);

            const dateForDay = new Date(weekStartDate); // Create a new date object for the specific day
            dateForDay.setDate(weekStartDate.getDate() + dayIndex); // Set the date based on the day index

            const textTitle = servicesList
                .filter((service) => slot?.services?.map(String).includes(service._id.toString())) // Filter services that match the slot
                .map((service) => service.serviceTitle) // Get the titles of the selected services
                .join("<br />"); // Join titles with a line break

            return {
                date: dateForDay.toISOString().split("T")[0], // Format the date
                startTime: slot.startTime, // Set the start time
                endTime: slot.endTime, // Set the end time
                color: "Primary", // Set the event color
                text: textTitle, // Set the event text with the services
                _id: slot._id, // Set the event ID
                services: slot.services
            };
        });
        setEvents(events as Events[]); // Update the events state with the formatted events
    }, [AuthState?.userData?.availability, servicesList]);

    useEffect(() => {
        setTimeout(() => {
            if (!scheduling?.startTime || !scheduling?.endTime) {
                router.push("/app/scheduling/settings")
            }
        }, 1000)
    }, [scheduling?.startTime, scheduling?.endTime])

    return (
        <PrivateRoute allowedRoles={[1, 2, 3] /* Admin, super admin, and User roles have access to this route */}>
            <AdminLayout>
                {!serviceOpen && !deleteData.open && !editData.open && (
                    <>
                        <div className="main-content r-margin" style={{ minHeight: "unset", height: "unset" }}>
                            <AppBreadcrumbs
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
                            actions={{ editCallback: editCallback, deleteCallback: deleteCallback }}
                        />
                    </>
                )}

                {serviceOpen &&
                    <ServiceSelection
                        open={serviceOpen}
                        servicesList={servicesList}
                        selectedServices={selectedServices}
                        handleServiceChange={handleServiceChange}
                        agreeModel={serviceAgreeModel}
                        closeModel={serviceCloseModel}
                        errorMessage={serviceErrorMessage}
                    />
                }

                {deleteData.open && !editData.open && (
                    <Confirmation title="Aktion überprüfen" subTitle="Bitte überprüfen Sie Ihre Aktion. Die von Ihnen beabsichtigte Aktion kann nicht rückgängig gemacht werden." handleClose={deleteCloseModel}
                        handleSubmit={deleteAgreeModel} />
                )}

                {!deleteData.open && editData.open &&
                    <ServiceSelection
                        title="Leistungen bearbeiten"
                        subTitle="Bitte wählen Sie die von Ihnen in diesem Zeitraum angebotenen Leistungen aus."
                        open={editData.open}
                        servicesList={servicesList}
                        selectedServices={selectedServices}
                        handleServiceChange={handleServiceChange}
                        agreeModel={editAgreeModel}
                        closeModel={editCloseModel}
                        errorMessage={serviceErrorMessage}
                        additionalInputProps={<div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
                            <div className="md:col-span-1">
                                <TimePickerInput
                                    label="Start"
                                    value={editData.startTime ? dayjs(`2024-01-01 ${editData.startTime}`) : null}
                                    onChange={(newValue) => {
                                        const formattedTime = dayjs(newValue).format("HH:mm");
                                        setEditData({ ...editData, startTime: formattedTime });
                                    }}
                                />
                            </div>
                            <div className="md:col-span-1">
                                <TimePickerInput
                                    label="End"
                                    value={editData.endTime ? dayjs(`2024-01-01 ${editData.endTime}`) : null}
                                    onChange={(newValue) => {
                                        const formattedTime = dayjs(newValue).format("HH:mm");
                                        setEditData({ ...editData, endTime: formattedTime });
                                    }}
                                />
                            </div>
                        </div>}
                    />
                }
            </AdminLayout>
        </PrivateRoute>
    );
};

export default WeeklyPlan;
