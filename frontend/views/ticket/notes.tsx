import { useCallback, useEffect, useState } from 'react';
import { AxiosError } from "axios";
import NoteBox from './noteBox'
import { errorResponseApiHandler } from '@blueprint/frontend/utils/errorResponseApiHandler';
import { INote } from '@shared/interfaces/ticketinterface';
import { getTicketNotesById } from 'services/ticket/ticketService';
import NoteCreateBox from './noteCreateBox';
import TablePagination from '@blueprint/frontend/components/tablePagination/tablePagination';

export default function Notes({ ticketId }: { ticketId?: string }) {
    const [notes, setNotes] = useState<INote[]>([]);
    const [page, setPage] = useState({ pagenum: 1, total: 0 });

   /**
   * Fetches CMS list data with pagination and search query.
   * @param {number} pagenum - The page number to fetch.
   */
   const fetchData = useCallback(async (pagenum: number = 1) => {
    if(!ticketId) return
    try {
      const response = await getTicketNotesById(
        pagenum,
        process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
        ticketId
      );
      const responseData = response?.data?.data;
      console.log(responseData);

      if (response?.status === 200) {        
        setNotes(responseData?.list);
        setPage({
          pagenum: responseData?.page,
          total: responseData?.totalCount,
        });
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    }
  }, [ticketId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);
  return (
    <>
        <div className='grid grid-cols-3 gap-4 mb-4'>
          {notes?.map((note) => (
            <NoteBox key={note._id} note={note} />
          ))}
        </div>
        {page?.total > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-1 mb-4">
            <TablePagination
              count={page?.total || 0}
              page={(page?.pagenum || 1) - 1}
              rowsPerPage={parseInt(process.env.NEXT_PUBLIC_PAGINATION_LIMIT || "10")}
              onPageChange={(newPage) => fetchData(newPage)}
            />
          </div>
        )}
        <NoteCreateBox ticketId={ticketId} fetchData={fetchData} />
    </>
  )
}
