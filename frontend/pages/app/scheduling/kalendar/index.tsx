import CalendarWeeklyScheduler from "@blueprint/frontend/components/calendar/calendarWeeklyScheduler";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";
import TerminplanungMenus from "../menus";

const Calendar = () => {
    const events = [
        {
            date: "2024-12-24",
            startTime: "08:00",
            endTime: "09:30",
            color: "Info",
            text: "Team Meeting",
        },
        {
            date: "2024-12-26",
            startTime: "08:40",
            endTime: "09:50",
            color: "Primary",
            text: "Client Meeting",
        },
        {
            date: "2024-12-24",
            startTime: "10:00",
            endTime: "11:00",
            color: "Secondary",
            text: "Project Review",
        },
    ] as {
        date: string;
        startTime: string;
        endTime: string;
        color: "Primary" | "Secondary" | "Success" | "Warning" | "Error" | "Info";
        text: string;
    }[];

    return (
        <PrivateRoute allowedRoles={[1, 2, 3] /* Admin, super admin and User role can access this route */}>
            <AdminLayout>
                <Breadcrumbs breadcrumbs={[{ href: "/app/scheduling/kalendar", text: "Terminplanung" }, { href: "", text: "Terminangebote" }]} />

                <TerminplanungMenus />

                <CalendarWeeklyScheduler
                    daysCount={6}
                    startTime="07:00"
                    endTime="19:00"
                    duration={60}
                    events={events}
                />
            </AdminLayout>
        </PrivateRoute>
    );
};
export default Calendar;