import { AxiosError } from "axios"
import { useRouter } from "next/router"
import Breadcrumbs from "components/breadCrumbs/breadCrumbs"
import { AdminLayout } from "components/layout/layout"
import PrivateRoute from "components/privateRoute/privateRoute"
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm"
import ServicesEditForm from "views/scheduling/services/addEdit"
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler"
import { updateCalDavEventService } from "services/calDav/calDavService"
import { IServiceDetails } from "@blueprint/shared/interfaces/calDavEventInterface"
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";

const ServicesEdit = () => {
    const router = useRouter(); // Initialize the router for navigation
    const { serviceId } = router.query; // Extract serviceId from the query parameters

    // Handle form submission and update the event with the provided data
    const handleSubmit = async (data: IServiceDetails) => {
        try {
            // Create the payload with the updated service details
            const payload = { serviceDetails: data };

            // Send the updated data to the server to update the event
            let response = await updateCalDavEventService(serviceId, payload);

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
                <Breadcrumbs breadcrumbs={[{ href: "/app/scheduling/kalendar", text: "Terminplanung" }, { href: "", text: "Terminangebote" }]} />

                <HookFormProvider onSubmit={handleSubmit}>
                    <ServicesEditForm serviceId={serviceId} />
                </HookFormProvider>
            </AdminLayout>
        </PrivateRoute>
    )
}

export default ServicesEdit