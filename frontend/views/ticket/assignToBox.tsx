import { EditIcon } from '@blueprint/frontend/components/icons/icons';
import TextInput from '@blueprint/frontend/components/textInput/textInput';
import { errorResponseApiHandler } from '@blueprint/frontend/utils/errorResponseApiHandler';
import { Autocomplete } from '@mui/material';
import { ITicket } from '@shared/interfaces/ticketInterface';
import { AxiosError } from 'axios';
import { themeColors } from 'constants/colorCodes';
import { AuthContext } from 'context/auth.context';
import React, { useCallback, useContext, useEffect, useState } from 'react'
import { assignTicketOwner, getTicketCategories, getTicketOwners, updateCategory } from 'services/ticket/ticketService';

export default function AssignToBox({ ticket, fetchData } : { ticket: Omit<ITicket, 'creatorId'> | null, fetchData: () => void }) {
    const { state: AuthState } = useContext(AuthContext) || {
        state: { roleData: null }, // Initialize roleData with null
    };
    const [isAssign, setAssign] = useState(false);
    const [users, setUsers] = useState<{label: string, value: string}[]>([]);


    // ! get users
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

    // ! handle assign ticket owner
    const handleAssignTicketOwner = async (ownerId: string) => {
      if (!ticket) return;
      try {
        const response = await assignTicketOwner(ticket?._id, ownerId);
        if (response?.status === 200) {
          fetchData();
          setAssign(false);
          getUsers('');
        }
      } catch (error) {
        errorResponseApiHandler(error as AxiosError);
      }
    }
    return (
      <>
        <div className="px-4 py-2 flex justify-between items-center" style={{backgroundColor: themeColors.colorD6D8DC}}>
          <span>Assigned To</span>
          {AuthState?.roleData?.roleType !== 3 && <span>
            <EditIcon color={themeColors.colorD91A32} className="w-4" cursor='pointer' onClick={() => setAssign(!isAssign)} />
          </span>}
        </div>
        {ticket?.ownerId && <div className="pl-2 pr-4 py-2 flex gap-1 items-center">
          <svg className="flex-shrink-0" width="42" height="42" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 18C14.1421 18 17.5 14.6421 17.5 10.5C17.5 6.35786 14.1421 3 10 3C5.85786 3 2.5 6.35786 2.5 10.5C2.5 14.6421 5.85786 18 10 18Z" stroke="#707070" strokeLinecap="round" strokeLinejoin="round"></path>
            <path d="M10 13C11.7259 13 13.125 11.6009 13.125 9.875C13.125 8.14911 11.7259 6.75 10 6.75C8.27411 6.75 6.875 8.14911 6.875 9.875C6.875 11.6009 8.27411 13 10 13Z" stroke="#707070" strokeLinecap="round" strokeLinejoin="round"></path>
            <path d="M4.98438 16.0761C5.45516 15.1505 6.17291 14.3732 7.05815 13.8303C7.94339 13.2874 8.9616 13 10.0001 13C11.0385 13 12.0567 13.2874 12.942 13.8303C13.8272 14.3732 14.545 15.1505 15.0158 16.0761" stroke="#707070" strokeLinecap="round" strokeLinejoin="round"></path>
          </svg>
          <div className="flex-1">
            <h6 className="font-bold text-sm flex justify-between gap-x-3">
              <span className="whitespace-nowrap text-ellipsis overflow-hidden w-full block">{ticket?.ownerId?.email}</span>
            </h6>
            <p className="text-xs">
              {ticket?.ownerId?.userRole === 1 ? "Super Admin" : ticket?.ownerId?.userRole === 2 ? "Admin" : "User"}
            </p>
          </div>
        </div>}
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
                  getUsers(value);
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
  )
}
