"use client";

import { useCallback, useEffect, useState } from "react";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import NoteBox from "./noteBox";
import NoteCreateBox from "./noteCreateBox";
import { getTicketNotesById } from "@blueprint/frontend/services/ticket/ticketService";
import { INote } from "@blueprint/shared/interfaces/ticket/ticketInterface";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import TablePagination from "@blueprint/frontend/components/tablePagination/tablePagination";

export default function Notes({ id }: { id?: string }) {
  const router = useRouter();
  const [note, setNote] = useState<INote | null>(null);
  const [notes, setNotes] = useState<INote[]>([]);
  const [page, setPage] = useState({ pagenum: 1, total: 0 });

  /**
   * Fetches CMS list data with pagination and search query.
   * @param {number} pagenum - The page number to fetch.
   */
  const fetchData = useCallback(
    async (pagenum: number = 1) => {
      if (!id) return;
      try {
        const response = await getTicketNotesById(
          pagenum,
          process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
          id
        );
        const responseData = response?.data?.data;

        if (response?.status === 200) {
          setNotes(responseData?.list);
          setPage({
            pagenum: responseData?.page,
            total: responseData?.totalCount,
          });
        }
      } catch (error) {
        errorResponseApiHandler(error as AxiosError, router);
      }
    },
    [id]
  );

  useEffect(() => {
    fetchData();
  }, [fetchData]);
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 2xl:grid-cols-3 gap-4 mb-4">
        {notes?.map((note) => (
          <NoteBox key={note._id} note={note} fetchData={fetchData} />
        ))}
      </div>
      {page?.total > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-1 mb-4">
          <TablePagination
            count={page?.total || 0}
            page={(page?.pagenum || 1) - 1}
            rowsPerPage={parseInt(
              process.env.NEXT_PUBLIC_PAGINATION_LIMIT || "10"
            )}
            onPageChange={(newPage) => fetchData(newPage)}
          />
        </div>
      )}
      <NoteCreateBox id={id} fetchData={fetchData} />
    </>
  );
}
