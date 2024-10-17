import { TicketDetailsRightSidebarProps } from "@shared/interfaces/ticketInterface";
import TimeKeeping from "./timeKeeping";
import TicketDetails from "./ticketDetails";
import { AuthContext } from "context/auth.context";
import { useContext } from "react";
import { themeColors } from "constants/colorCodes";
import Dropdown from "@blueprint/frontend/components/dropdown/dropdown";
import {updateFollowUpDate} from "services/ticket/ticketService";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { AxiosError } from "axios";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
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
  setTimeKeepingHour,
  updateTimekeeping,
  open,
  setOpen,
  agreeModel,
  closeModel,
  deleteId,
  setDeleteId,
}) => {
  const { state: AuthState } = useContext(AuthContext) || {
    state: { roleData: null }, // Initialize roleData with null
  };
  const handleFollowUpDate = async (ticketId: string, followUpDate: string) => {
    try {
      const response = await updateFollowUpDate(ticketId, followUpDate);
      if (response?.status === 200) {
        fetchData();
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    }
  }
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
        {/* Follow up part */}
        <div>
        {AuthState?.roleData?.roleType === 3 ? <>
                  <div className="p-4 space-y-2">
                    <p className="capitalize">Status: {ticket?.status?.replace(/_/g, ' ')}</p>
                    {ticket?.status === 'follow_up' && ticket?.followUpDate && <p className="capitalize">Follow Up: {new Intl.DateTimeFormat('de-DE', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                      hour12: false,
                    }).format(new Date(ticket?.followUpDate || new Date()))}</p>}
                  </div>
                </> : <>
                  <div className="px-4 py-2">
                    {ticket?.status === 'follow_up' && (<TextInput
                      label="Follow Up"
                      datatype="date"
                      type="date"
                      fullWidth
                      InputLabelProps={{
                        shrink: true,
                        className: "!ml-1",
                      }}
                      value={ticket?.followUpDate}
                      onChange={(e) => {
                        handleFollowUpDate(ticket?._id as string, e.target.value);
                      }}
                    />)}
                  </div>
                  {/* <AssignToBox ticket={ticket} fetchData={fetchData} /> */}
                </>
                }
        </div>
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
          setTimeKeepingHour={setTimeKeepingHour}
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
