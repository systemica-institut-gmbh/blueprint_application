"use client";

import { AxiosError } from "axios"
import { useParams, useRouter } from "next/navigation"
import Breadcrumbs from "components/breadCrumbs/breadCrumbs"
import { AdminLayout } from "@blueprint/frontend/components/layout/layout"
import PrivateRoute from "@blueprint/frontend/components/privateRoute/privateRoute"
import ServicesEditForm from "views/scheduling/services/addEdit"
import { updateCalDavService } from "services/calDav/calDavService"
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm"
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler"
import { IServiceDetails } from "@blueprint/shared/interfaces/calDavInterface"
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";

/**
 * ServicesEdit Component
 * 
 * This component provides a page for editing an existing service. It includes a form for updating service details
 * and handles the submission of the updated data to the server.
 * 
 * @returns {JSX.Element} The `ServicesEdit` component.
 */
const ServicesEdit = () => {
    const router = useRouter(); // Initialize the router for navigation
    const { serviceId } = useParams(); // Extract serviceId from the query parameters

    // Handle form submission and update the event with the provided data
    const handleSubmit = async (data: IServiceDetails) => {
        try {
            // Create the payload with the updated service details
            const payload = { serviceDetails: data };

            // Send the updated data to the server to update the event
            let response = await updateCalDavService(serviceId, payload);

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
        <PrivateRoute allowedRoles={[1, 2, 3] /* Admin, super admin and User role can access this route */}>
            <AdminLayout>
                <Breadcrumbs breadcrumbs={[{ href: "/app/scheduling/calendar", text: "Terminplanung" }, { href: "", text: "Terminangebote" }]} />

                <HookFormProvider onSubmit={handleSubmit}>
                    <ServicesEditForm serviceId={serviceId} />
                </HookFormProvider>
            </AdminLayout>
        </PrivateRoute>
    )
}

export default ServicesEdit