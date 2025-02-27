"use client";

import { useContext } from "react";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { AdminLayout } from "@blueprint/frontend/components/layout/layout";
import ExternalUserAddEditForm from "views/externalUser/addEdit";
import { createNewUserService } from "services/externalUser/externalUserService";
import PrivateRoute from "@blueprint/frontend/components/privateRoute/privateRoute";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import { AuthContext } from "context/auth.context";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm";
import { IExternalUser } from "@blueprint/shared/interfaces/externalUserInterface";
import H1 from "@blueprint/frontend/components/h1/h1";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";

/**
 * AddExternalUser component for managing user registration and existing user interaction.
 * 
 * This component handles the registration of a new user or managing an existing user based on the 
 * query parameter 'AddExternalUser'. It shows a form for the user to submit their details.
 * 
 * @returns {JSX.Element} The rendered component for either new user registration or existing user management.
 */
const AddExternalUser = () => {
    const router = useRouter();

    // Access authentication state (user data) from the AuthContext
    const { state: AuthState } = useContext(AuthContext) || { state: { userData: null } };

    /**
     * Handles the registration of a new external user.
     * This function sends the user details to the backend to create a new user, and redirects to the 
     * external user list upon success.
     * 
     * @param {IExternalUser} data - The external user details to be registered.
     * @returns {Promise<boolean | undefined>} Returns a boolean indicating the success or failure of the operation.
     */
    const handleRegister = async (data: IExternalUser): Promise<boolean | undefined> => {
        try {
            // Prepare the payload with the user data and required fields
            const payload = {
                userId: AuthState?.userData?._id,
                cipher: data?.cipher || "",
                email: data?.email || "",
                firstName: data?.firstName || "",
                lastName: data?.lastName || "",
                tel: data?.tel || "",
                streetHouseAddress: data?.streetHouseAddress || "",
                postalCode: data?.postalCode || "",
                place: data?.place || "",
                country: data?.country || "",
                dob: data?.dob || new Date(),
            };
            const addPaylod: IExternalUser = {
                ...payload,
                isScheduled: false, // New user is not scheduled
                isActive: 1, // Active status for the user
            };

            // Send the data to the backend to create the new user
            const response = await createNewUserService(addPaylod);

            if (response.status === 200) {
                // Show a success message using toast
                toast.custom(<Toast message={response?.data?.message} />);
                // Redirect the user to the external user list page
                router.push('/app/external-user');
            }
        } catch (error: unknown) {
            // Handle errors that occur during the API call (e.g., network or server issues)
            errorResponseApiHandler(error as AxiosError, router);
            return false;
        }
    };

    return (
        <PrivateRoute allowedRoles={[1, 2, 3] /* Admin, super admin, and User role can access this route */}>
            <AdminLayout>
                {/* Breadcrumb navigation */}
                <Breadcrumbs breadcrumbs={[{ href: "/app/external-user", text: "Klient:innen" }, { href: "", text: "neue" }]} />

                {/* Page title */}
                <div className="flex justify-between items-center xs:mb-4 sm:mb-7">
                    <H1 text="Neue Klient:in" />
                </div>

                {/* Hook form provider for handling form submission */}
                <HookFormProvider onSubmit={handleRegister}>
                    {/* Form for adding or editing an external user */}
                    <ExternalUserAddEditForm />
                </HookFormProvider>
            </AdminLayout>
        </PrivateRoute>
    );
};

export default AddExternalUser;