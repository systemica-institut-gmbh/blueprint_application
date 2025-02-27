"use client";

import { useCallback, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AxiosError } from "axios";
import SchedulingMenus from "../menus";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs"
import { AdminLayout } from "@blueprint/frontend/components/layout/layout"
import PrivateRoute from "@blueprint/frontend/components/privateRoute/privateRoute"
import ServicesList from "views/scheduling/services/list";
import { deleteCalDavService, getAllCalDavsByCreatorService } from "services/calDav/calDavService";
import { AuthContext } from "context/auth.context";
import H2 from "@blueprint/frontend/components/h2/h2";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import TablePagination from "@blueprint/frontend/components/tablePagination/tablePagination";
import Confirmation from "@blueprint/frontend/components/confirmation/confirmation";
import Notice from "@blueprint/frontend/components/notice/notice"

/**
 * SchedulingServiceList Component
 *
 * This component displays a paginated list of scheduling services created by the authenticated user.
 * Users can delete, view, or manage scheduling services from this interface.
 * 
 * @returns {JSX.Element} The `SchedulingServiceList` component.
 */
const SchedulingServiceList = () => {
    const router = useRouter(); // Initialize the router for navigation
    const [page, setPage] = useState({ pagenum: 1, total: 0 }); // State to manage pagination details (current page and total items)
    const [list, setList] = useState([]); // State to store the list of events
    const [open, setOpen] = useState(false); // State to control the visibility of the modal
    const [deleteId, setDeleteId] = useState<string | string[] | null>(null); // State to store the ID of the event to be deleted
    const { state: AuthState, dispatch: AuthDispatch } = useContext(AuthContext) || { state: { userData: null }, dispatch: () => { }, }; // Get user data from authentication context

    // Confirms and processes the deletion of a CMS item.
    const agreeModel = async () => {
        try {
            const response = await deleteCalDavService(deleteId); // Call service to delete the event by ID
            if (response?.status === 200) { // If the deletion is successful (status 200)
                let responseData = response?.data?.data;
                setOpen(false); // Close the modal
                setDeleteId(null); // Clear the delete ID
                fetchData(); // Refresh the data by fetching the updated list
                toast.custom(<Toast message={response?.data?.message} />); // Show success message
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
            errorResponseApiHandler(error as AxiosError, router); // Handle any errors that occur during deletion
        }
    };

    // Closes the confirmation modal without performing any action.
    const closeModel = () => {
        setOpen(false); // Close the modal
        setDeleteId(null); // Clear the delete ID
    };

    // Fetches the list of CalDAV events for the authenticated user
    const fetchData = useCallback(
        async (pagenum: number = 1) => {
            try {
                // Fetch events by creator ID and current page number
                const response = await getAllCalDavsByCreatorService(
                    AuthState?.userData?._id,
                    pagenum,
                    process.env.NEXT_PUBLIC_PAGINATION_LIMIT
                );
                if (response?.status === 200) { // If the request is successful (status 200)
                    const responseData = response?.data?.data;
                    setList(responseData.list); // Update the list of events
                    setPage({
                        pagenum: responseData?.page, // Update current page number
                        total: responseData?.totalCount, // Update total event count
                    });
                }
            } catch (error) {
                errorResponseApiHandler(error as AxiosError, router); // Handle errors from the fetch request
            }
        },
        [AuthState?.userData?._id] // Dependency on user ID to refetch data if the user changes
    );

    // Runs fetchData once the user data is available
    useEffect(() => {
        if (AuthState?.userData?._id) {
            fetchData(); // Fetch the data when the component is mounted or the user ID is available
        }
    }, [AuthState?.userData?._id]); // Re-run effect when user data changes


    return (
        <PrivateRoute allowedRoles={[1, 2, 3] /* Admin, super admin and User role can access this route */}>
            <AdminLayout>
                {!open && (
                    <>
                        <Breadcrumbs breadcrumbs={[{ href: "/app/scheduling/calendar", text: "Terminplanung" }, { href: "", text: "Terminangebote" }]} />

                        <SchedulingMenus />

                        <div className="flex justify-between items-center xs:mb-4 sm:mb-7 mt-4">
                            <H2 text="Terminangebote" className="xs:!text-xl sm:!text-C28 !text-color0E0E0E" />
                        </div>

                        <div className="mb-6">
                            <Notice description="Die hier erstellten Terminangebote werden in Ihrer Terminplanung mit Zeiteinheiten ausgewiesen." />
                        </div>

                        {page?.total > 0 && (
                            <div className="grid grid-cols-1 lg:grid-cols-1 mb-[-15px]">
                                <TablePagination
                                    count={page?.total || 0}
                                    page={(page?.pagenum || 1) - 1}
                                    rowsPerPage={parseInt(process.env.NEXT_PUBLIC_PAGINATION_LIMIT || "10")}
                                    onPageChange={(newPage) => fetchData(newPage)}
                                />
                            </div>
                        )}

                        <ServicesList list={list} setOpen={setOpen} setDeleteId={setDeleteId} />
                    </>
                )}

                {open && (
                    <Confirmation title="Aktion überprüfen" subTitle="Bitte überprüfen Sie Ihre Aktion. Die von Ihnen beabsichtigte Aktion kann nicht rückgängig gemacht werden." handleClose={closeModel}
                        handleSubmit={agreeModel} />
                )}
            </AdminLayout>
        </PrivateRoute>
    )
}

export default SchedulingServiceList