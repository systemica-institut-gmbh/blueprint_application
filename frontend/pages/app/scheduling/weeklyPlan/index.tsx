import { useState } from "react";
import { AxiosError } from "axios";
import { useRouter } from "next/router";
import TerminplanungMenus from "../menus";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";
import ServiceSelection from "views/scheduling/weeklyPlan/serviceSelection";
import { Events, ServiceObject, TimeRangeData } from "@shared/interfaces/calDavInterface";
import CalendarScheduler from "@blueprint/frontend/components/calendarScheduler/calendarScheduler";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import H2 from "@blueprint/frontend/components/h2/h2";

/**
 * WeeklyPlan component is responsible for displaying the scheduling calendar and handling the service selection process.
 * It allows users to select time slots for appointments and confirm the services offered during those times.
 * 
 * @returns {JSX.Element} The rendered WeeklyPlan component.
 */
const WeeklyPlan = () => {
    const router = useRouter();

    // State hooks
    const [open, setOpen] = useState(false); // Controls visibility of the service selection modal
    const [selectedData, setSelectedData] = useState<TimeRangeData | null>(null); // Stores selected time range data
    const [selectedServices, setSelectedServices] = useState<ServiceObject[]>([]); // Stores selected service IDs
    const [events, setEvents] = useState<Events[]>([]);

    // List of available services for selection, populated with sample data.
    const servicesList = [
        { _id: "1", title: "Service 1" },
        { _id: "2", title: "Service 2" },
        { _id: "3", title: "Service 3" }
    ] as ServiceObject[];

    // Handles the selection of a time range in the calendar.
    const handleTimeRangeSelection = (data: TimeRangeData) => {
        if (data.startTime === data.endTime && data.startDate === data.endDate) {
            return false
        }
        setOpen(true); // Open the modal to confirm services
        setSelectedData(data); // Store the selected time range data
    };

    // Handes the confirmation of the selected time range and services.
    const agreeModel = async () => {
        try {
            if (selectedData) {
                let serviceText = selectedServices.map(item => item.title) // Extract the title from each selected service
                    .join("<br />"); // Join the titles with a newline character

                setSelectedServices([])
                let pushData = {
                    date: selectedData.startDate,
                    startTime: selectedData.startTime,
                    endTime: selectedData.endTime,
                    color: "Primary",
                    text: serviceText // Store the text with line breaks
                } as Events;

                setOpen(false);
                setSelectedData(null);
                setEvents((prev) => [...prev, pushData]);
            }
        } catch (error) {
            // Handles any errors and passes them to the error handler
            errorResponseApiHandler(error as AxiosError, router);
        }
    };

    // Closes the service selection modal without taking any action.
    const closeModel = () => {
        setSelectedServices([])
        setSelectedData(null)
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

    return (
        <PrivateRoute allowedRoles={[1, 2, 3] /* Admin, super admin, and User roles have access to this route */}>
            <AdminLayout>
                {!open && (
                    <>
                        <Breadcrumbs
                            breadcrumbs={[
                                { href: "/app/scheduling/kalendar", text: "Terminplanung" },
                                { href: "", text: "Terminangebote" }
                            ]}
                        />
                        <TerminplanungMenus />
                        <div className="flex justify-between items-center xs:mb-4 sm:mb-7 mt-4">
                            <H2 text="Wochenplan" className="xs:!text-xl sm:!text-C28 !text-color0E0E0E" />
                        </div>
                        <CalendarScheduler
                            daysCount={6}
                            startTime="07:00"
                            endTime="19:00"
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
                />
            </AdminLayout>
        </PrivateRoute>
    );
};

export default WeeklyPlan;
