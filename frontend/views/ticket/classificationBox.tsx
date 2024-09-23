import { EditIcon } from '@blueprint/frontend/components/icons/icons';
import TextInput from '@blueprint/frontend/components/textInput/textInput';
import { errorResponseApiHandler } from '@blueprint/frontend/utils/errorResponseApiHandler';
import { Autocomplete } from '@mui/material';
import { ITicket } from '@shared/interfaces/ticketinterface';
import { AxiosError } from 'axios';
import { themeColors } from 'constants/colorCodes';
import { AuthContext } from 'context/auth.context';
import React, { useCallback, useContext, useEffect, useState } from 'react'
import { getClassifications, updateCategory, updateClassification } from 'services/ticket/ticketService';

export default function ClassificationBox({ ticket, fetchTicketData } : { ticket: Omit<ITicket, 'creatorId'> | null, fetchTicketData: () => void }) {
    const { state: AuthState } = useContext(AuthContext) || {
        state: { roleData: null }, // Initialize roleData with null
    };
    const [isClassification, setClassification] = useState(false);
    const [classifications1, setClassifications1] = useState<{label: string, value: string}[]>([]);
    const [classifications2, setClassifications2] = useState<{label: string, value: string}[]>([]);
    const [classifications3, setClassifications3] = useState<{label: string, value: string}[]>([]);
    const [classifications4, setClassifications4] = useState<{label: string, value: string}[]>([]);
    const [classifications5, setClassifications5] = useState<{label: string, value: string}[]>([]);
    const [page, setPage] = useState({ pagenum: 1, total: 0 });
    const [search1, setSearch1] = useState('');
    const [search2, setSearch2] = useState('');
    const [search3, setSearch3] = useState('');
    const [search4, setSearch4] = useState('');
    const [search5, setSearch5] = useState('');

    // ! fetch classifications 1
    const fetchData1 = useCallback(async (pagenum: number = 1) => {
        try {      
          const response = await getClassifications(
            1,
            pagenum,
            process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
            search1
          );
          const responseData = response?.data?.data;
          
          if (response?.status === 200) {        
            setClassifications1(responseData?.list?.map((classification: {name: string, _id: string}) => ({ label: classification.name, value: classification._id })));
            setPage({
              pagenum: responseData?.page,
              total: responseData?.totalCount,
            });
          }
        } catch (error) {
          errorResponseApiHandler(error as AxiosError);
        }
      }, [ticket?._id, search1]);

      useEffect(() => {
        fetchData1();
      }, [fetchData1]);

    // ! fetch classifications 2
    const fetchData2 = useCallback(async (pagenum: number = 1) => {
        try {      
          const response = await getClassifications(
            2,
            pagenum,
            process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
            search2
          );
          const responseData = response?.data?.data;
          
          if (response?.status === 200) {        
            setClassifications2(responseData?.list?.map((classification: {name: string, _id: string}) => ({ label: classification.name, value: classification._id })));
            setPage({
              pagenum: responseData?.page,
              total: responseData?.totalCount,
            });
          }
        } catch (error) {
          errorResponseApiHandler(error as AxiosError);
        }
      }, [ticket?._id, search2]);

      useEffect(() => {
        fetchData2();
      }, [fetchData2]);

    // ! fetch classifications 3
    const fetchData3 = useCallback(async (pagenum: number = 1) => {
        try {      
          const response = await getClassifications(
            3,
            pagenum,
            process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
            search3
          );
          const responseData = response?.data?.data;
          
          if (response?.status === 200) {        
            setClassifications3(responseData?.list?.map((classification: {name: string, _id: string}) => ({ label: classification.name, value: classification._id })));
            setPage({
              pagenum: responseData?.page,
              total: responseData?.totalCount,
            });
          }
        } catch (error) {
          errorResponseApiHandler(error as AxiosError);
        }
      }, [ticket?._id, search3]);

      useEffect(() => {
        fetchData3();
      }, [fetchData3]);

    const fetchData4 = useCallback(async (pagenum: number = 1) => {
        try {
            const response = await getClassifications(
                4,
                pagenum,
                process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
                search4
            );
            const responseData = response?.data?.data;

            if (response?.status === 200) {
                setClassifications4(responseData?.list?.map((classification: {name: string, _id: string}) => ({ label: classification.name, value: classification._id })));
                setPage({
                    pagenum: responseData?.page,
                    total: responseData?.totalCount,
                });
            }
        } catch (error) {
            errorResponseApiHandler(error as AxiosError);
        }
    }, [ticket?._id, search4]);

    useEffect(() => {
        fetchData4();
    }, [fetchData4]);

    const fetchData5 = useCallback(async (pagenum: number = 1) => {
        try {
            const response = await getClassifications(
                5,
                pagenum,
                process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
                search5
            );
            const responseData = response?.data?.data;

            if (response?.status === 200) {
                setClassifications5(responseData?.list?.map((classification: {name: string, _id: string}) => ({ label: classification.name, value: classification._id })));
                setPage({
                    pagenum: responseData?.page,
                    total: responseData?.totalCount,
                });
            }
        } catch (error) {
            errorResponseApiHandler(error as AxiosError);
        }
    }, [ticket?._id, search5]);

    useEffect(() => {
        fetchData5();
    }, [fetchData5]);

      // ! update classification
      
      const handleClassificationChange = async (classificationNo: string, classificationId: string) => {
        if(!ticket) return
        try {
          const response = await updateClassification(ticket?._id, classificationNo, classificationId);
          if (response?.status === 200) {
            fetchTicketData();
            setClassification(false);
            setSearch1('');
            setSearch2('');
            setSearch3('');
              setSearch4('');
              setSearch5('');
          }
        } catch (error) {
          errorResponseApiHandler(error as AxiosError);
        }
      }
    return (
      <>
            <div className="px-4 py-2 flex justify-between items-center" style={{backgroundColor: themeColors.colorD6D8DC}}>
                <span>Classifications</span>
                    {AuthState?.roleData?.roleType !== 3 && <span>
                    <EditIcon color={themeColors.colorD91A32} className="w-4" cursor='pointer' onClick={() => setClassification(!isClassification)} />
                </span>}
            </div>
            {<div className="px-4 py-2">
                <p className='text-sm'><strong>Classification 1 :</strong> {ticket?.classification1Id?.name || 'N/A'}</p>
            </div>}
            {AuthState?.roleData?.roleType !== 3 && isClassification &&
                <Autocomplete
                    disablePortal
                    renderInput={(params) => (
                        <TextInput
                            {...params}
                            label="Search"
                            fullWidth
                        />
                    )}
                    options={classifications1 || []}
                    id="search"
                    onInputChange={(e, value)=> {
                      setSearch1(value);
                    }}
                    onChange={(e, value) => {
                      handleClassificationChange('1', value?.value as string);
                    }}
                />
            }
            {<div className="px-4 py-2">
                <p className='text-sm'><strong>Classification 2 :</strong> {ticket?.classification2Id?.name || 'N/A'}</p>
            </div>}
            {AuthState?.roleData?.roleType !== 3 && isClassification &&
                <Autocomplete
                    disablePortal
                    renderInput={(params) => (
                        <TextInput
                            {...params}
                            label="Search"
                            fullWidth
                        />
                    )}
                    options={classifications2 || []}
                    id="search"
                    onInputChange={(e, value)=> {
                      setSearch2(value);
                    }}
                    onChange={(e, value) => {
                      handleClassificationChange('2', value?.value as string);
                    }}
                />
            }
            {<div className="px-4 py-2">
                <p className='text-sm'><strong>Classification 3 :</strong> {ticket?.classification3Id?.name || 'N/A'}</p>
            </div>}
            {AuthState?.roleData?.roleType !== 3 && isClassification &&
                <Autocomplete
                    disablePortal
                    renderInput={(params) => (
                        <TextInput
                            {...params}
                            label="Search"
                            fullWidth
                        />
                    )}
                    options={classifications3 || []}
                    id="search"
                    onInputChange={(e, value)=> {
                      setSearch3(value);
                    }}
                    onChange={(e, value) => {
                      handleClassificationChange('3', value?.value as string);
                    }}
                />
            }
          {<div className="px-4 py-2">
              <p className='text-sm'><strong>Classification 4 :</strong> {ticket?.classification4Id?.name || 'N/A'}</p>
          </div>}
          {AuthState?.roleData?.roleType !== 3 && isClassification &&
              <Autocomplete
                  disablePortal
                  renderInput={(params) => (
                      <TextInput
                          {...params}
                          label="Search"
                          fullWidth
                      />
                  )}
                  options={classifications4 || []}
                  id="search"
                  onInputChange={(e, value)=> {
                      setSearch4(value);
                  }}
                  onChange={(e, value) => {
                      handleClassificationChange('4', value?.value as string);
                  }}
              />
          }
          {<div className="px-4 py-2">
              <p className='text-sm'><strong>Classification 5 :</strong> {ticket?.classification5Id?.name || 'N/A'}</p>
          </div>}
          {AuthState?.roleData?.roleType !== 3 && isClassification &&
              <Autocomplete
                  disablePortal
                  renderInput={(params) => (
                      <TextInput
                          {...params}
                          label="Search"
                          fullWidth
                      />
                  )}
                  options={classifications5 || []}
                  id="search"
                  onInputChange={(e, value)=> {
                      setSearch5(value);
                  }}
                  onChange={(e, value) => {
                      handleClassificationChange('5', value?.value as string);
                  }}
              />
          }
        </>
  )
}
