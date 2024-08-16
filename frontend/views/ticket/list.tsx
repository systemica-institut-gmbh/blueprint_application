import { DeleteIcon } from "@blueprint/frontend/components/icons/icons";
import Table from "@blueprint/frontend/components/table/table";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { AxiosError } from "axios";
import { themeColors } from "constants/colorCodes";
import { useRouter } from "next/router";
import { useCallback, useEffect, useState } from "react";
import { getTickets } from "services/ticket/ticketService";
import { ITicket } from '@shared/interfaces/ticketinterface';
import TablePagination from "@blueprint/frontend/components/tablePagination/tablePagination";

export default function TicketList() {
  const [ticketList, setTicketList] = useState<ITicket[]>([]);
  const [deleteIcon, setDeleteIcon] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [page, setPage] = useState({ pagenum: 1, total: 0 });
  const router = useRouter()

  /**
   * Fetches CMS list data with pagination and search query.
   * @param {number} pagenum - The page number to fetch.
   */
  const fetchData = useCallback(async (pagenum: number = 1) => {
    try {
      const response = await getTickets(
        pagenum,
        process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
      );
      const responseData = response?.data?.data;
      console.log(responseData);

      if (response?.status === 200) {        
        setTicketList(responseData?.list);
        setPage({
          pagenum: responseData?.page,
          total: responseData?.totalCount,
        });
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Column definitions for the CMS table
  const columns = [
    {
      header: "CREATED AT",
      key: "createdAt",
      thClassName: "whitespace-nowrap",
      tdClassName: "whitespace-nowrap",
      render: (item: ITicket) => (
        <div className='cursor-pointer' onClick={()=> {
            router.push(`/app/tickets/${item?.ticketId}`)
        }}>
          {new Intl.DateTimeFormat("de-DE", {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          }).format(new Date(item.createdAt))}
        </div>
      ),
    },
    {
      header: "SUBJECT",
      key: "subject",
      thClassName: "whitespace-nowrap",
      render: (item: ITicket) => (
        <div className='cursor-pointer' onClick={()=> {
            router.push(`/app/tickets/${item?.ticketId}`)
        }}>
          {item.title}
        </div>
      ),
    },
    {
      header: "CREATOR",
      key: "creator",
      thClassName: "whitespace-nowrap",
      render: (item: ITicket) => (
        <div className='cursor-pointer' onClick={()=> {
            router.push(`/app/tickets/${item?.ticketId}`)
        }}>
          {item.replyEmail || 'N/A'}
        </div>
      ),
    },
    {
      header: "STATUS",
      key: "status",
      thClassName: "whitespace-nowrap",
      render: (item: ITicket) => (
        <div className='cursor-pointer capitalize' onClick={()=> {
            router.push(`/app/tickets/${item?.ticketId}`)
        }}>
          {item.status?.replace(/_/g, ' ')}
        </div>
      ),
    },
    {
      header: "",
      render: (item: any) => (
        <div className="flex justify-end items-center">
          <span title={`Löschen`} className={`cursor-pointer flex justify-end`}>
            <DeleteIcon
              color={
                deleteIcon === item?._id
                  ? themeColors?.colorD91A32
                  : themeColors?.color707070
              }
              onClick={() => {
                setOpen(true);
                setDeleteId(item?._id || null);
              }}
              onMouseEnter={() => setDeleteIcon(item?._id || "")}
              onMouseLeave={() => setDeleteIcon(null)}
            />
          </span>
        </div>
      ),
    },
  ];
  return (
    <>
      {page?.total > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-1 mb-[-15px]">
          <TablePagination
            count={page?.total || 0}
            page={(page?.pagenum || 1) - 1}
            rowsPerPage={parseInt(process.env.NEXT_PUBLIC_PAGINATION_LIMIT || "10")}
            onPageChange={(newPage) => fetchData(newPage)}
          />
        </div>
      )}
      <Table columns={columns} data={ticketList} />
    </>
  );
}
