"use client";

import { TicketDetailsRightSidebarProps } from "@blueprint/shared/interfaces/ticket/ticketInterface";
import TimeKeeping from "./timeKeeping";
import TicketDetails from "./ticketDetails";

const TicketDetailsRightSidebar: React.FC<TicketDetailsRightSidebarProps> = ({
  ticket,
  userAndAnonUsers,
  users,
  categories,
  timeKeepings,
  isTimeKeeping,
  setIsTimeKeeping,
  fetchData,
  fetchTicketTimeKeepings,
  handleAssignTicketOwner,
  handleCategoryChange,
  getUsers,
  updateCreator,
  updateTicketIdName,
  setEditOrDelete,
  editOrDelete,
  ticketId,
  setTicketId,
  timeKeepingDescription,
  setTimeKeepingDescription,
  timekeepingDate,
  setTimekeepingDate,
  timekeepingHour,
  setTimeKeepingHour,
  updateTimekeeping,
  open,
  setOpen,
  agreeModel,
  closeModel,
  deleteId,
  setDeleteId,
}) => {
  return (
    <div className="2xl:w-[30%] xl:w-[35%] w-full">
      <div className="flex flex-col space-y-3">
        {/* Details content here */}
        <TicketDetails
          editOrDelete={editOrDelete}
          setEditOrDelete={setEditOrDelete}
          userAndAnonUsers={userAndAnonUsers}
          getUsers={getUsers}
          updateCreator={updateCreator}
          ticketId={ticketId}
          ticket={ticket}
          handleAssignTicketOwner={handleAssignTicketOwner}
          closeModel={closeModel}
          agreeModel={agreeModel}
          open={open}
          updateTicketIdName={updateTicketIdName}
          setOpen={setOpen}
          users={users}
          fetchData={fetchData}
        />
        {/* Details Content End Here */}
        {/* Time keeping content start here */}
        <TimeKeeping
          timeKeepings={timeKeepings}
          deleteId={deleteId}
          open={open}
          closeModel={closeModel}
          agreeModel={agreeModel}
          editOrDelete={editOrDelete}
          timeKeepingDescription={timeKeepingDescription}
          setTimeKeepingDescription={setTimeKeepingDescription}
          timekeepingHour={timekeepingHour}
          setTimeKeepingHour={setTimeKeepingHour}
          timekeepingDate={timekeepingDate}
          setTimekeepingDate={setTimekeepingDate}
          setEditOrDelete={setEditOrDelete}
          updateTimekeeping={updateTimekeeping}
          ticket={ticket}
          setIsTimeKeeping={setIsTimeKeeping}
          setOpen={setOpen}
          isTimeKeeping={isTimeKeeping}
          setDeleteId={setDeleteId}
          fetchTicketTimeKeepings={fetchTicketTimeKeepings}
        />
      </div>
    </div>
  );
};

export default TicketDetailsRightSidebar;
