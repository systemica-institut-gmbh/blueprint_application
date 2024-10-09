import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { IOwnerUserDropDown } from "@shared/interfaces/ticketInterface";
import { AxiosError } from "axios";
import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";
import { AuthContext } from "context/auth.context";
import React, { useContext, useEffect, useState } from "react";
import { getTicketOwners } from "services/ticket/ticketService";
import { getAllUserAndAnonUsers } from "services/user/userService";
import TicketPageView from "views/ticket/pageView";

const CreateTickets = () => {
  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: { email: "" } },
  };
  const [userAndAnonUsers, setUserAndAnonUsers] = useState<
    { label: string; value: string }[]
  >([]);

  const [users, setUsers] = useState<{ label: string; value: string }[]>([]);

  async function getUsers(search: string) {
    try {
      const response = await getTicketOwners(search as string);

      if (response?.status === 200) {
        setUsers(
          response?.data?.data?.list?.map(
            (item: { email: string; _id: string }) => ({
              label: item?.email,
              value: item?._id,
            })
          ) as IOwnerUserDropDown[]
        );
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    }
  }
  useEffect(() => {
    getUsers("");
  }, []);

  useEffect(() => {
    const fetchUserAndAnonUsersData = async () => {
      // Dispatch an action to reset authentication state
      try {
        const response = await getAllUserAndAnonUsers();
        setUserAndAnonUsers(
          response?.data?.data.map(
            (item: { email: string; _id: string; userDetails: { nachname?: string; vorname?: string } }) => ({
              label:
                item?.userDetails?.nachname || item?.userDetails?.vorname
                  ? `${item?.userDetails?.nachname} ${item?.userDetails?.vorname} || ${item.email}`
                  : item.email,
              value: item?._id,
            })
          ) as any[]
        );
      } catch (error) {
        errorResponseApiHandler(error as AxiosError);
      }
    };

    fetchUserAndAnonUsersData();
  }, []);

  return (
    <PrivateRoute
      allowedRoles={
        [1, 2, 3] /* Admin, super admin and User role can access this route */
      }
    >
      <AdminLayout>
        <TicketPageView
          creatorData={userAndAnonUsers}
          ownerData={users}
          owner={true}
          userData={AuthState?.userData as { email: string; _id: string, nachname: string, vorname: string }}
        />
      </AdminLayout>
    </PrivateRoute>
  );
};

export default CreateTickets;
