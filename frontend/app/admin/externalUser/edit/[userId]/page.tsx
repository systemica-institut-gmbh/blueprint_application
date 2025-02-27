"use client";

import { useCallback, useEffect, useState } from "react";
import { AxiosError } from "axios";
import { useParams, useRouter } from "next/navigation";
import { AdminLayout } from "@blueprint/frontend/components/layout/layout";
import PrivateRoute from "@blueprint/frontend/components/privateRoute/privateRoute";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import ExternalUserAddEditForm from "views/externalUser/addEdit";
import { getExternalByUserIdService, updateUserByIdService } from "services/externalUser/externalUserService";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm";
import { IExternalUser } from "@blueprint/shared/interfaces/externalUserInterface";
import H1 from "@blueprint/frontend/components/h1/h1";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";

/**
 * EditExternalUser component for managing user registration and existing user interaction.
 * 
 * This component handles the editing of an existing external user's details. It fetches the current user's 
 * information based on the 'userId' query parameter, displays the existing details in a form, 
 * and allows for updates to be submitted.
 * 
 * @returns {JSX.Element} The rendered component for editing an existing external user.
 */
const EditExternalUser = () => {
    const router = useRouter();
    const { userId } = useParams();

    const [userData, setUserData] = useState<IExternalUser | null>(null);

    /**
     * Handles the submission of the form to update an existing external user's details.
     * 
     * @param {IExternalUser} data - The updated external user details.
     * @returns {Promise<boolean | undefined>} Returns a boolean indicating the success or failure of the operation.
     */
    const handleRegister = async (data: IExternalUser): Promise<boolean | undefined> => {
        try {
            if (userData?._id) {
                // Prepare the payload with the updated user data
                const payload = {
                    userId: userData?._id,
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

                // Send the updated data to the backend to update the user
                const response = await updateUserByIdService(payload);
                if (response.status === 200) {
                    // Show a success message using toast
                    toast.custom(<Toast message={response?.data?.message} />);
                    // Redirect the user to the external user list page
                    router.push('/app/external-user');
                }
            }
        } catch (error: unknown) {
            // Handle errors that occur during the API call (e.g., network or server issues)
            errorResponseApiHandler(error as AxiosError, router);
            return false;
        }
    };

    /**
     * Fetches the data of an external user based on the userId query parameter.
     * This is used to populate the form with the user's existing information.
     */
    const fetchData = useCallback(async () => {
        try {
            if (typeof userId === "string") {
                const response = await getExternalByUserIdService(userId);
                setUserData(response.data.data);
            }
        } catch (error: unknown) {
            // Handle errors that occur during the API call
            errorResponseApiHandler(error as AxiosError, router);
            return false;
        }
    }, [userId]);

    // Fetch user data when userId changes
    useEffect(() => {
        if (userId) {
            fetchData();
        }
    }, [userId]);

    return (
        <PrivateRoute allowedRoles={[1, 2, 3] /* Admin, super admin, and User role can access this route */}>
            <AdminLayout>
                {/* Breadcrumb navigation */}
                <Breadcrumbs breadcrumbs={[{ href: "/app/external-user", text: "Klient:innen" }, { href: "", text: "bearbeiten" }]} />

                {/* Page title */}
                <div className="flex justify-between items-center xs:mb-4 sm:mb-7">
                    <H1 text="Klient:in Bearbeiten" />
                </div>

                {/* Hook form provider for handling form submission */}
                <HookFormProvider onSubmit={handleRegister}>
                    {/* Form for adding or editing an external user */}
                    <ExternalUserAddEditForm userData={userData} isEdit={true} />
                </HookFormProvider>
            </AdminLayout>
        </PrivateRoute>
    );
};

export default EditExternalUser;