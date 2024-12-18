import { useContext } from "react";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm";
import TerminplanungMenus from "../menus";
import SettingsForm from "views/scheduling/settings";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { AxiosError } from "axios";
import { saveSchedulingSettingsService } from "services/calDav/calDavService";
import { useRouter } from "next/router";
import { SchedulingSettings } from "@blueprint/shared/interfaces/calDavEventInterface";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { AuthContext } from "context/auth.context";

/**
 * Terminplanung settings component for rendering the main Terminplanung settings view.
 *
 * @returns {JSX.Element} The rendered Terminplanung settings component with a protected route.
 */
const TerminplanungSettings = () => {
    const router = useRouter(); // Initialize the router for navigation

    const { dispatch: AuthDispatch } = useContext(AuthContext) || {
        dispatch: () => { }, // Default dispatch function
    };

    // Format the time from the time picker to a string with hours and minutes
    const formatTimePickerOutput = (time: Date) => {
        const hours = time.getHours().toString().padStart(2, "0"); // Ensure hours have two digits.
        const minutes = time.getMinutes().toString().padStart(2, "0"); // Ensure minutes have two digits.

        return `${hours}:${minutes}`; // Combine hours and minutes into the final format.
    };

    // Handle form submission and save scheduling settings
    const handleSubmit = async (data: SchedulingSettings) => {
        try {
            // Parse the start and end time to Date objects
            const parsedStartTime = new Date(data?.startTime as string);
            const parsedEndTime = new Date(data?.endTime as string);

            // Prepare the payload with formatted times and other settings
            const payload = {
                startTime: formatTimePickerOutput(parsedStartTime), // Format start time
                endTime: formatTimePickerOutput(parsedEndTime), // Format end time
                availableOnWeekend: data?.availableOnWeekend, // Weekend availability setting
                personalInfo: data?.personalInfo, // Personal information
                address: data?.address, // Address setting
                contactDetails: data?.contactDetails, // Contact details
                cancellation: data?.cancellation, // Cancellation policy
                dataProtection: data?.dataProtection, // Data protection policy
                performance: data?.performance, // Performance details
            };

            // Send the updated data to the server to save the settings
            let response = await saveSchedulingSettingsService(payload);

            // If the response is successful, update the local storage and dispatch the authentication action
            if (response?.status === 200) {
                let responseData = response?.data?.data;

                // Display a success toast message
                toast.custom(<Toast message={response?.data?.message} />);

                // Save user data to local storage
                localStorage.setItem(`${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-user-data`, JSON.stringify(responseData));

                // Dispatch action to update the authentication state in the global context
                AuthDispatch({
                    type: "LOGIN", // Action type for logging in
                    payload: {
                        isLoggedin: true, // Set logged-in status to true
                        userData: responseData, // Store user data
                        roleData: responseData?.roleId, // Store role data
                    },
                });
            }
        } catch (error) {
            // Handle any errors and display an error message
            errorResponseApiHandler(error as AxiosError, router);
        }
    };

    return (
        <PrivateRoute allowedRoles={[1, 2, 3] /* Admin, super admin and User role can access this route */}>
            <AdminLayout>
                <Breadcrumbs breadcrumbs={[{ href: "", text: "Terminplanung" }]} />

                <TerminplanungMenus />

                <HookFormProvider onSubmit={handleSubmit}>
                    <SettingsForm />
                </HookFormProvider>
            </AdminLayout>
        </PrivateRoute>
    );
};

export default TerminplanungSettings;