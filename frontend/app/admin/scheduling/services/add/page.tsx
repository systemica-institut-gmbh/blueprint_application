"use client";

import { useContext } from "react";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import { AdminLayout } from "@blueprint/frontend/components/layout/layout";
import PrivateRoute from "@blueprint/frontend/components/privateRoute/privateRoute";
import { AuthContext } from "context/auth.context";
import ServicesAddForm from "views/scheduling/services/addEdit";
import { createNewEventService } from "services/calDav/calDavService";
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { IServiceDetails } from "@blueprint/shared/interfaces/calDavInterface";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";

/**
 * ServicesAdd Component
 * 
 * This component provides a page for adding new services. It includes a form for
 * entering service details and handles form submission to create a new event.
 * 
 * @returns {JSX.Element} The `ServicesAdd` component.
 */
const ServicesAdd = () => {
    const router = useRouter(); // Initialize the router for navigation

    // Get the user data from the authentication context
    const { state: AuthState } = useContext(AuthContext) || { state: { userData: null } };

    // Handle form submission to create a new service.
    const handleSubmit = async (data: IServiceDetails) => {
        try {
            // Create the payload with the service details and creator's email
            const payload = { serviceDetails: data, creatorEmail: AuthState?.userData?.email };

            // Send the updated data to the server to create a new event
            let response = await createNewEventService(payload);

            // If the response status is 200 (successful), show a success toast and navigate back
            if (response?.status === 200) {
                toast.custom(<Toast message={response?.data?.message} />); // Display success message
                router.back(); // Navigate back to the previous page
            }
        } catch (error) {
            // Handle any errors that occur during the process and display an error message
            errorResponseApiHandler(error as AxiosError, router);
        }
    };

    return (
        <PrivateRoute allowedRoles={[1, 2, 3]}>
            <AdminLayout>
                {/* Breadcrumbs for navigation */}
                <Breadcrumbs
                    breadcrumbs={[
                        { href: "/app/scheduling/calendar", text: "Terminplanung" },
                        { href: "", text: "Terminangebote" }
                    ]}
                />

                {/* HookFormProvider to handle form submission */}
                <HookFormProvider onSubmit={handleSubmit}>
                    <ServicesAddForm />
                </HookFormProvider>
            </AdminLayout>
        </PrivateRoute>
    );
};

export default ServicesAdd;