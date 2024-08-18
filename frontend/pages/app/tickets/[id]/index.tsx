import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import Dropdown from "@blueprint/frontend/components/dropdown/dropdown";
import { EditIcon } from "@blueprint/frontend/components/icons/icons";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { Autocomplete } from "@mui/material";
import { themeMessages } from "@shared/constants";
import { ITicket } from "@shared/interfaces/ticketinterface";
import { AxiosError } from "axios";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";
import { themeColors } from "constants/colorCodes";
import { AuthContext } from "context/auth.context";
import { useRouter } from "next/router";
import { useContext, useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { assignTicketOwner, getTicketById, getTicketOwners, updateAnonUser, updateFollowUpDate, updateTicketStatus } from "services/ticket/ticketService";
import TicketMessages from "views/ticket/messages";
import Notes from "views/ticket/notes";

type DeviatorInputs = {
  email: string;
  tel: string;
}

function Ticket() {
  const { state: AuthState } = useContext(AuthContext) || {
    state: { roleData: null }, // Initialize roleData with null
  };

  const router = useRouter();
  const { id } = router.query;
  const [ticket, setTicket] = useState<Omit<ITicket, 'creatorId'> | null>(null);
  const [tab, setTab] = useState("messages");
  const [users, setUsers] = useState<{label: string, value: string}[]>([]);
  const [isAssign, setAssign] = useState(false);
  const [isDeviator, setDeviator] = useState(false);
  
  // Initialize react-hook-form methods and validation
  const {
    register,
    handleSubmit,
    setValue,
    trigger,
    getValues,
    reset,
    formState: { errors, isLoading },
  } = useForm<DeviatorInputs>();

  async function getUsers(search: string) {
    try {
      // Fetch page data using service function.
      const response = await getTicketOwners(search as string);
      
      if (response?.status === 200) {
        setUsers(response?.data?.data?.list?.map((item : {email: string, _id: string}) => ({label: item?.email, value: item?._id})) as any[]);
      }
    } catch (error) {
      // Handle any errors with the errorResponseApiHandler.
      errorResponseApiHandler(error as AxiosError);
    }
  }
  useEffect(() => {
    getUsers("")
  }, [])
  /**
   * Fetches page data by ID and updates CMS context state.
   * Handles error responses with errorResponseApiHandler.
   */
  async function fetchData() {
    try {
      // Fetch page data using service function.
      const response = await getTicketById(id as string);

      console.log(response);
      if (response?.status === 200) {
        setTicket(response?.data?.data as ITicket);
      }
    } catch (error) {
      // Handle any errors with the errorResponseApiHandler.
      errorResponseApiHandler(error as AxiosError);
    }
  }

  useEffect(() => {
    // Fetch data when pageId changes.
    if (id) {
      fetchData();
    }
  }, [id]);

  // ! update ticket status
  const handleTicketStatus = async (ticketId: string, status: string) => {
    try {
      const response = await updateTicketStatus(ticketId, status);
      if (response?.status === 200) {
        fetchData();
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    }
  }

  // ! update follow up date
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

  // ! handle assign ticket owner
  const handleAssignTicketOwner = async (ownerId: string) => {
    if (!ticket) return;
    try {
      const response = await assignTicketOwner(ticket?._id, ownerId);
      if (response?.status === 200) {
        fetchData();
        setAssign(false);
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    }
  }

  
  const onSubmit: SubmitHandler<DeviatorInputs> = async (data) => {
    const inputData = { ...data };
    if(!id) return
    try {
      const res = await updateAnonUser(
        {
          ticketId: id,
          anonUserId: ticket?.deviatedCreatorId?._id,
          ...inputData
        }
      );

      if (res.status === 200) {
        // let resData = res?.data?.data;
        toast.custom(<Toast message={themeMessages?.Success} />);
        fetchData();
        reset();
        setDeviator(false);
        return true;
      } else {
        // Return false if response status is not 200
        return false;
      }
    } catch (error: unknown) {
      // Handle API error and redirect
      errorResponseApiHandler(error as AxiosError);
      return false;
    }
  };
    
  return (
    <PrivateRoute
      allowedRoles={
        [1, 2, 3] /* Admin, super admin and User role can access this route */
      }
    >
      <AdminLayout>
        <Breadcrumbs breadcrumbs={[{ href: "/tickets", text: "Tickets" }, {  text: ticket?.ticketId }]} />
        {/* Title for the ticket page */}
        <div className="flex flex-wrap gap-4 justify-between items-center xs:mb-4 sm:mb-7">
          <p
            className={`font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts flex-1`}
          >
            {ticket?.title}
          </p>
          {/* <div className="text-right text-sm">
            <p className="capitalize">Status: {ticket?.status?.replace(/_/g, ' ')}</p>
            {
              ticket?.createdAt && <span className="whitespace-nowrap">
                {new Intl.DateTimeFormat('de-DE', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                  hour12: false,
                }).format(new Date(ticket?.createdAt))}
              </span>
            }
          </div> */}
        </div>
          <div className="mb-4">
            <ul className="flex text-sm">
              <li className="p-2 border-b cursor-pointer"
                onClick={()=> setTab('messages')}
                style={tab === 'messages' ? {color:  themeColors.colorD91A32, borderColor: themeColors.colorD91A32}: {}}
              >
                  Messages
              </li>
              { AuthState?.roleData?.roleType !== 3 && <li className="p-2 border-b cursor-pointer"
                onClick={()=> setTab('notes')}
                style={tab === 'notes' ? {color:  themeColors.colorD91A32, borderColor: themeColors.colorD91A32}: {}}
              >
                  Notes
              </li>}
            </ul>
          </div>
          <div className="flex gap-4 flex-col-reverse lg:flex-row">
              <div>
                {tab === 'messages' && <TicketMessages ticket={ticket} id={ticket?._id} />}
                {tab === 'notes' && AuthState?.roleData?.roleType !== 3 && <Notes id={ticket?._id} />}
              </div>
            <div className="lg:min-w-[250px] lg:max-w-[250px]">
              <div className="border">
                {AuthState?.roleData?.roleType === 3 ? <>
                  <div className="px-4 py-2" style={{backgroundColor: themeColors.colorD6D8DC}}>Status & Follow Up</div>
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
                  <div className="px-4 py-2" style={{backgroundColor: themeColors.colorD6D8DC}}>Status & Follow Up</div>
                  <Dropdown
                    label="Status"
                    fullWidth
                    select={true}
                    value={ticket?.status}
                    // SelectProps={{
                    //   native: false,
                    //   renderValue: (selected) => (selected === "true" ? "Ja" : "Nein"),
                    // }}
                    // register={register("anrede", {
                    //   required: themeMessages.RequiredField,
                    // })}
                    // error={!!errors.anrede}
                    // errorMessage={errors?.anrede?.message as string}
                    onChange={(e) => {
                      handleTicketStatus(ticket?._id as string, e.target.value);
                    }}
                    options={[
                      { label: "Open", value: "open" },
                      { label: "In Progress", value: "in_progress" },
                      { label: "Follow Up", value: "follow_up" },
                      { label: "Archived", value: "archived" },
                      { label: "Closed", value: "closed" },
                    ]}
                  />
                  {ticket?.status === 'follow_up' && (<TextInput
                    label="Follow Up"
                    datatype="datetime-local"
                    type="datetime-local"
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
                  
                  <div className="px-4 py-2" style={{backgroundColor: themeColors.colorD6D8DC}}>Assigned To</div>
                  <div className="pl-2 pr-4 py-2 flex gap-1 items-center">
                    <svg className="flex-shrink-0" width="42" height="42" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10 18C14.1421 18 17.5 14.6421 17.5 10.5C17.5 6.35786 14.1421 3 10 3C5.85786 3 2.5 6.35786 2.5 10.5C2.5 14.6421 5.85786 18 10 18Z" stroke="#707070" strokeLinecap="round" strokeLinejoin="round"></path>
                      <path d="M10 13C11.7259 13 13.125 11.6009 13.125 9.875C13.125 8.14911 11.7259 6.75 10 6.75C8.27411 6.75 6.875 8.14911 6.875 9.875C6.875 11.6009 8.27411 13 10 13Z" stroke="#707070" strokeLinecap="round" strokeLinejoin="round"></path>
                      <path d="M4.98438 16.0761C5.45516 15.1505 6.17291 14.3732 7.05815 13.8303C7.94339 13.2874 8.9616 13 10.0001 13C11.0385 13 12.0567 13.2874 12.942 13.8303C13.8272 14.3732 14.545 15.1505 15.0158 16.0761" stroke="#707070" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                    <div className="flex-1">
                      <h6 className="font-bold text-sm flex justify-between gap-x-3">
                        <span className="whitespace-nowrap text-ellipsis overflow-hidden w-full block">{ticket?.ownerId?.email}</span>
                        {AuthState?.roleData?.roleType !== 3 && <span>
                          <EditIcon color={themeColors.colorD91A32} className="w-4" cursor='pointer' onClick={() => setAssign(!isAssign)} />
                        </span>}
                      </h6>
                      <p className="text-xs">
                        {ticket?.ownerId?.userRole === 1 ? "Super Admin" : ticket?.ownerId?.userRole === 2 ? "Admin" : "User"}
                      </p>
                    </div>
                  </div>
                  {AuthState?.roleData?.roleType !== 3 && isAssign &&
                    <Autocomplete
                      disablePortal
                      renderInput={(params) => (
                        <TextInput
                          {...params}
                          label="Search"
                          fullWidth
                        />
                      )}
                      options={users || []}
                      // filterOptions={(options) => filterOptions(options)}
                      // renderOption={renderOption}
                      // PaperComponent={(props) => <Paper {...props} sx={{ marginTop: isMobile ? 0 : 2.5 }} />}
                      id="search"
                      // slotProps={{
                      //   paper: {
                      //     elevation: 0,
                      //   },
                      // }}
                      // sx={{
                      //   padding: 0,
                      //   background: "transparent",
                      // }}
                      onInputChange={(e, value)=> {
                        getUsers(value)
                      }}
                      onChange={(e, value) => {
                        handleAssignTicketOwner(value?.value as string);
                      }}
                      // renderInput={(params) => (
                      //   <TextInput
                      //     {...params}
                      //     label={!isMobile ? "Suchbegriff" : ""}
                      //     placeholder={isMobile ? "Suchbegriff" : ""}
                      //     fullWidth
                      //     onFocus={handleFocus}
                      //     onChange={handleSearch}
                      //     InputProps={getInputProps(params)}
                    />
                  }
                </>
                }
                {ticket?.deviatedCreatorId && (
                  <>
                    <div className="px-4 py-2" style={{backgroundColor: themeColors.colorD6D8DC}}>Deviator User</div>
                    <div className="px-4 py-2 text-sm">
                      <p>Email: {ticket?.deviatedCreatorId?.email}</p>
                      <p>Tel: {ticket?.deviatedCreatorId?.tel}</p>
                      {AuthState?.roleData?.roleType !== 3 && <span className="flex justify-end">
                          <EditIcon color={themeColors.colorD91A32} className="w-4" cursor='pointer' onClick={() => {
                            setDeviator(!isDeviator)        
                            setValue("email", ticket?.deviatedCreatorId?.email as string || '');
                            setValue("tel", ticket?.deviatedCreatorId?.tel as string || '');
                            trigger('email');
                            trigger('tel');
                          }} />
                      </span>}
                    </div>
                    {
                      isDeviator && <form onSubmit={handleSubmit(onSubmit)}>
                        <fieldset className="space-y-4 px-4 my-4" disabled={isLoading}>
                          <TextInput label="Email" register={register("email")} InputLabelProps={{
                            shrink: ticket?.deviatedCreatorId?.email ? true : undefined
                          }} />
                          <TextInput label="Telephone" register={register("tel")} InputLabelProps={{
                            shrink: ticket?.deviatedCreatorId?.tel ? true : undefined
                          }} />
                          <ButtonSecondary text="Update" type="submit" classes="w-full" />
                        </fieldset>
                      </form>
                    }
                  </>
                )}
              </div>
            </div>
          </div>
      </AdminLayout>
    </PrivateRoute>
  );
}

export default Ticket;
