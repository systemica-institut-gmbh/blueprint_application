"use client";

import { useContext, useState } from "react";
import dayjs, { Dayjs } from "dayjs";
import {
  BookingDataResponse,
  ICalDav,
} from "@blueprint/shared/interfaces/calDav/calDavInterface";
import { UserAll } from "@blueprint/shared/interfaces/user/userInterface";
import { SchedulingLayout } from "components/layout/layout";
import AppointmentAction from "views/scheduling/appointment/action";
import { SchedulingContext } from "context/scheduling.context";

/**
 * Component that displays the confirmed booking details.
 * Handles displaying the confirmed appointment information and updating the scheduling context.
 *
 * @component
 * @returns {JSX.Element} The SchedulingConfirmation page layout with the confirmed booking details and UI components.
 */
const ConfirmedAppointment = () => {
  // Context for scheduling state and dispatch
  const { state: schedulingState, dispatch: SchedulingDispatch } = useContext(
    SchedulingContext
  ) || {
    state: {},
    dispatch: () => {},
  };

  // State to hold booking data
  const [bookingData, setBookingData] = useState<{
    creatorDetails: UserAll;
    serviceId: ICalDav;
    date: Dayjs | null;
    startTime: string;
    _id: string;
  }>();

  /**
   * Callback function to update scheduling context with booking data.
   * @param {BookingDataResponse} responseData - The booking data response to update context with.
   */
  const getbookingCallBack = (responseData: BookingDataResponse) => {
    SchedulingDispatch({
      type: "SCHEDULING_SERVICE",
      payload: { service: responseData.serviceId },
    });

    SchedulingDispatch({
      type: "SCHEDULING_USER",
      payload: {
        user: { ...responseData.creatorId, ...responseData.creatorDetails },
      },
    });

    SchedulingDispatch({
      type: "SCHEDULING_CLIENT",
      payload: {
        client: {
          ...responseData.externalUserId,
          ...responseData.externalUserDetails,
        },
      },
    });

    SchedulingDispatch({
      type: "SCHEDULING_DATA",
      payload: {
        slot: {
          date: dayjs(responseData.date).toDate(),
          startTime: responseData.startTime,
          endTime: responseData.endTime,
        },
      },
    });

    SchedulingDispatch({
      type: "SCHEDULING_EXISTING_NEW_USER",
      payload: { newOrExistUser: false },
    });

    setBookingData(responseData); // Set the booking data to state
  };

  return (
    <SchedulingLayout>
      <AppointmentAction
        action={4}
        submitted={true}
        schedulingData={schedulingState}
        bookingData={bookingData}
        renderButton={() => null}
        getbookingCallBack={getbookingCallBack}
      />
    </SchedulingLayout>
  );
};

export default ConfirmedAppointment;
