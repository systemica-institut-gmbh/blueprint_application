import { errorResponseApiHandler } from '@blueprint/frontend/utils/errorResponseApiHandler';
import { IOwnerUserDropDown } from '@shared/interfaces/ticketinterface';
import { AxiosError } from 'axios';
import { AdminLayout } from 'components/layout/layout';
import PrivateRoute from 'components/privateRoute/privateRoute';
import { AuthContext } from 'context/auth.context';
import React, { useContext, useEffect, useState } from 'react';
import { getTicketOwners } from 'services/ticket/ticketService';
import TicketPageView from 'views/ticket/pageView';

const CreateTickets = () => {
    const { state: AuthState } = useContext(AuthContext) || {
        state: { userData: { email: "" } },
      };

    const [users, setUsers] = useState<{ label: string, value: string }[]>([]);

    async function getUsers(search: string) {

        try {
            const response = await getTicketOwners(search as string);

            if (response?.status === 200) {
                setUsers(response?.data?.data?.list?.map((item: { email: string, _id: string }) => ({ label: item?.email, value: item?._id })) as IOwnerUserDropDown[]);
            }
        } catch (error) {
            // Handle any errors with the errorResponseApiHandler.
            errorResponseApiHandler(error as AxiosError);
        }
    }
    useEffect(() => {
        getUsers("")
    }, [])

    return (
    <PrivateRoute allowedRoles={[1, 2, 3] /* Admin, super admin and User role can access this route */} >
        <AdminLayout>
        <TicketPageView ownerData={users} owner={true} userData={AuthState?.userData as { email: string }} />
        </AdminLayout>
    </PrivateRoute>
    );
};

export default CreateTickets;