"use client";

import { useCallback, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AxiosError } from "axios";
import AppBreadcrumbs from "components/breadCrumbs/breadCrumbs";
import { changeStatusByIdService, deleteExternalUsersService, getAllExternalUserService } from "@blueprint/frontend/services/externalUser/externalUserService";
import H2 from "@blueprint/frontend/components/h2/h2";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import TablePagination from "@blueprint/frontend/components/tablePagination/tablePagination";
import Confirmation from "@blueprint/frontend/components/confirmation/confirmation";
import H1 from "@blueprint/frontend/components/h1/h1";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { DeleteIcon, SortASC, SortDESC } from "@blueprint/frontend/components/icons/icons";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import PrivateRoute from "components/privateRoute/privateRoute"
import { AdminLayout } from "components/layout/layout"
import ExternalUserList from "views/externalUser/list";
import { AuthContext } from "context/auth.context";

/**
 * ExternalUser Component
 *
 * This component manages the display of external users (clients) with functionalities such as:
 * - Viewing and managing active users, scheduled users, and archived users.
 * - Pagination for displaying user lists.
 * - Searching users based on query input.
 * - Deleting and updating statuses of users with confirmation modals.
 * 
 * @returns {JSX.Element} The `ExternalUser` component, which includes lists of users, action buttons, and modals for confirmation.
 */
const ExternalUser = () => {
    const router = useRouter(); // Initialize the router for navigation
    const [page, setPage] = useState({ scheduledUsers: { pagenum: 1, total: 0 }, activeUsers: { pagenum: 1, total: 0 }, archivedUsers: { pagenum: 1, total: 0 } }); // State to manage pagination details (current page and total items)
    const [list, setList] = useState({ scheduledUsers: [], activeUsers: [], archivedUsers: [] }); // State to store the list of events
    const [open, setOpen] = useState(false); // State to control the visibility of the modal
    const [selectedIds, setSelectedIds] = useState<{ scheduledUsers: string[], activeUsers: string[], archivedUsers: string[] }>({ scheduledUsers: [], activeUsers: [], archivedUsers: [] }); // State to store the ID of the event to be deleted
    const { state: AuthState } = useContext(AuthContext) || { state: { userData: null } }; // Get user data from authentication context
    const [searchQuery, setSearchQuery] = useState({ scheduledUsers: "", activeUsers: "", archivedUsers: "" });

    // Confirms and processes the deletion of a CMS item.
    const agreeModel = async () => {
        try {
            const payload = selectedIds.activeUsers?.length > 0 ? selectedIds.activeUsers : selectedIds.scheduledUsers?.length > 0 ? selectedIds.scheduledUsers : []
            const response = await deleteExternalUsersService(payload); // Call service to delete the event by ID
            if (response?.status === 200) { // If the deletion is successful (status 200)
                setOpen(false);
                setSelectedIds({ ...selectedIds, scheduledUsers: [], activeUsers: [] });
                refreshData()
                toast.custom(<Toast message={response?.data?.message} />); // Show success message
            }
        } catch (error) {
            errorResponseApiHandler(error as AxiosError, router); // Handle any errors that occur during deletion
        }
    };

    // Closes the confirmation modal without performing any action.
    const closeModel = () => {
        setOpen(false); // Close the modal
    };

    // Generic fetch function for users
    const fetchUsers = useCallback(
        async (activeStatus: string, isScheduled: boolean | null, searchQueryKey: keyof typeof searchQuery, pagenum: number = 1) => {
            try {
                const payload = {
                    userId: AuthState?.userData?._id,
                    pagenum: pagenum,
                    limit: process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
                    activeStatus, // Active status (e.g., "1" for active, "2" for archived)
                    search: searchQuery[searchQueryKey], // Search query based on user category
                    ...(isScheduled !== null && { isScheduled }) // Add isScheduled only if defined
                };

                const response = await getAllExternalUserService(payload);

                if (response?.status === 200) {
                    const responseData = response?.data?.data;

                    // Update the list state dynamically
                    setList(prevList => ({
                        ...prevList,
                        [searchQueryKey]: responseData.list
                    }));

                    // Update pagination state dynamically
                    setPage(prevPage => ({
                        ...prevPage,
                        [searchQueryKey]: {
                            pagenum: responseData?.page,
                            total: responseData?.totalCount,
                        }
                    }));
                }
            } catch (error) {
                errorResponseApiHandler(error as AxiosError, router); // Handle errors from the fetch request
            }
        },
        [AuthState?.userData?._id, searchQuery] // Dependent on user data and search query
    );

    // Runs all fetch functions once the user data is available
    useEffect(() => {
        if (AuthState?.userData?._id) {
            refreshData()
        }
    }, [AuthState?.userData?._id, searchQuery.activeUsers, searchQuery.scheduledUsers, searchQuery.archivedUsers]);

    const refreshData = () => {
        // Fetch Active users (isScheduled = false for active users)
        fetchUsers("1", false, "activeUsers");

        // Fetch Scheduled users (isScheduled = true for scheduled users)
        fetchUsers("1", true, "scheduledUsers");

        // Fetch Archived users (activeStatus = "2" for archived users, isScheduled = false)
        fetchUsers("2", null, "archivedUsers");
    }

    const updateStatus = async (status: string, userIds: string[]) => {
        try {
            const response = await changeStatusByIdService({ status, userIds });
            if (response.status === 200) {
                setSelectedIds({ ...selectedIds, scheduledUsers: [], activeUsers: [] });
                refreshData();
            }
        } catch (error) {
            errorResponseApiHandler(error as AxiosError, router); // Handle errors from the fetch request
        }
    };

    return (
        <PrivateRoute allowedRoles={[1, 2, 3] /* Admin, super admin and User role can access this route */}>
            <AdminLayout>
                {!open &&
                    <>
                        <AppBreadcrumbs breadcrumbs={[{ href: "", text: "Klient:innen" }]} />

                        <div className="flex justify-between items-center mb-4">
                            <H1 text="Klient:innen" />
                        </div>

                        <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4 mt-10 mb-5">
                            <ButtonPrimary classes="!px-0" onClick={() => selectedIds.archivedUsers?.length > 0 && updateStatus("1", selectedIds.archivedUsers)}>
                                <SortDESC color={themeColors?.PrimaryBtnTxtColor} width="22" height="22" />
                                <span className="text-sm font-medium outline-none interFonts text-PrimaryBtnTxtColor">Aktive</span>
                            </ButtonPrimary>
                            <ButtonPrimary classes="!px-0" onClick={() => selectedIds.activeUsers?.length > 0 && updateStatus("2", selectedIds.activeUsers)}>
                                <SortASC color={themeColors?.PrimaryBtnTxtColor} width="22" height="22" />
                                <span className="text-sm font-medium outline-none interFonts text-PrimaryBtnTxtColor">Archivierte</span>
                            </ButtonPrimary>
                            <ButtonPrimary classes="!px-0" onClick={() => (selectedIds.scheduledUsers?.length > 0 || selectedIds.activeUsers?.length > 0 || selectedIds.archivedUsers?.length > 0) && setOpen(true)}>
                                <DeleteIcon color={themeColors?.PrimaryBtnTxtColor} width="22" height="22" />
                                <span className="text-sm font-medium outline-none interFonts text-PrimaryBtnTxtColor">Entfernen</span>
                            </ButtonPrimary>
                        </div>

                        {/* Active Clients */}
                        <div className="mb-10">
                            <div className="flex justify-between items-center mb-4">
                                <H2 text="Aktive Klient:innen" className="!text-color0E0E0E" />
                                <div className="ml-auto xs:hidden sm:block">
                                    <TextInput
                                        type="text"
                                        label="Suche"
                                        name="Suche"
                                        value={searchQuery.activeUsers || ""}
                                        onChange={(e) => setSearchQuery({ ...searchQuery, activeUsers: e.target.value })}
                                    />
                                </div>
                            </div>

                            {page?.activeUsers.total > 0 && (
                                <div className="grid grid-cols-1 lg:grid-cols-1 mb-[-15px]">
                                    <TablePagination
                                        count={page?.activeUsers.total || 0}
                                        page={(page?.activeUsers.pagenum || 1) - 1}
                                        rowsPerPage={parseInt(process.env.NEXT_PUBLIC_PAGINATION_LIMIT || "10")}
                                        onPageChange={(newPage) => fetchUsers("1", false, "activeUsers", newPage)}
                                    />
                                </div>
                            )}

                            <ExternalUserList list={list.activeUsers} setSelectedIds={setSelectedIds} selectedIds={selectedIds.activeUsers} userType={1} />
                        </div>

                        {/* New Clients - created while scheduling */}
                        {page?.scheduledUsers.total > 0 && (
                            <div className="mb-10">
                                <div className="flex justify-between items-center mb-4">
                                    <H2 text="Neuaufzunehmende Klient:innen" className="!text-color0E0E0E" />
                                    <div className="ml-auto xs:hidden sm:block">
                                        <TextInput
                                            type="text"
                                            label="Suche"
                                            name="Suche"
                                            value={searchQuery.scheduledUsers || ""}
                                            onChange={(e) => setSearchQuery({ ...searchQuery, scheduledUsers: e.target.value })}
                                        />
                                    </div>
                                </div>


                                <div className="grid grid-cols-1 lg:grid-cols-1 mb-[-15px]">
                                    <TablePagination
                                        count={page?.scheduledUsers.total || 0}
                                        page={(page?.scheduledUsers.pagenum || 1) - 1}
                                        rowsPerPage={parseInt(process.env.NEXT_PUBLIC_PAGINATION_LIMIT || "10")}
                                        onPageChange={(newPage) => fetchUsers("1", true, "scheduledUsers", newPage)}
                                    />
                                </div>

                                <ExternalUserList list={list.scheduledUsers} setSelectedIds={setSelectedIds} selectedIds={selectedIds.scheduledUsers} userType={2} />
                            </div>
                        )}

                        {/* Archived Clients */}
                        {page?.archivedUsers.total > 0 && (
                            <div>
                                <div className="flex justify-between items-center mb-4">
                                    <H2 text="Archivierte Klient:innen" className="!text-color0E0E0E" />
                                    <div className="ml-auto xs:hidden sm:block">
                                        <TextInput
                                            type="text"
                                            label="Suche"
                                            name="Suche"
                                            value={searchQuery.archivedUsers || ""}
                                            onChange={(e) => setSearchQuery({ ...searchQuery, archivedUsers: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-1 mb-[-15px]">
                                    <TablePagination
                                        count={page?.archivedUsers.total || 0}
                                        page={(page?.archivedUsers.pagenum || 1) - 1}
                                        rowsPerPage={parseInt(process.env.NEXT_PUBLIC_PAGINATION_LIMIT || "10")}
                                        onPageChange={(newPage) => fetchUsers("2", null, "archivedUsers", newPage)}
                                    />
                                </div>

                                <ExternalUserList list={list.archivedUsers} setSelectedIds={setSelectedIds} selectedIds={selectedIds.archivedUsers} userType={3} />
                            </div>
                        )}
                    </>
                }

                {open &&
                    <Confirmation title="Aktion überprüfen" subTitle="Bitte überprüfen Sie Ihre Aktion. Die von Ihnen beabsichtigte Aktion kann nicht rückgängig gemacht werden." handleClose={closeModel}
                        handleSubmit={agreeModel} />
                }
            </AdminLayout>
        </PrivateRoute>
    );
};

export default ExternalUser;