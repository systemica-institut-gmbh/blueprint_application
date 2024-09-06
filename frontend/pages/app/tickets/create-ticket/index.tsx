import { AdminLayout } from 'components/layout/layout';
import PrivateRoute from 'components/privateRoute/privateRoute';
import { AuthContext } from 'context/auth.context';
import React, { useContext } from 'react';
import TicketPageView from 'views/ticket/pageView';

const CreateTickets = () => {
    const { state: AuthState } = useContext(AuthContext) || {
        state: { userData: { email: "" } },
      };
    return (
    <PrivateRoute allowedRoles={[1, 2, 3] /* Admin, super admin and User role can access this route */} >
        <AdminLayout>
        <TicketPageView userData={AuthState?.userData as { email: string }} />
        </AdminLayout>
    </PrivateRoute>
    );
};

export default CreateTickets;