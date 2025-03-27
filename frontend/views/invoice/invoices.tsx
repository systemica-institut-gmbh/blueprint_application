"use client";

import { useCallback, useEffect, useState } from "react";
import type { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { Table, TableCell, TableHead, TableRow } from "@mui/material";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import Breadcrumbs from "@blueprint/frontend/components/breadCrumbs/breadCrumbs";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { getInvoices } from "@blueprint/frontend/services/invoice/invoiceService";
import FilterButtonMultiSelect from "@blueprint/frontend/components/filterButtonMultiSelect/filterButtonMultiSelect";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import { invoiceStatusDropdownData } from "@blueprint/frontend/constants/filterData";
import Item from "./item";

export default function InvoiceList({
  me,
  user,
}: {
  me?: boolean;
  user?: string;
}) {
  const router = useRouter();
  // states
  const [isLoading, setLoading] = useState(false);
  const [invoices, setInvoices] = useState<any[]>([]);
  const [page, setPage] = useState({ page: 1, total: 0 });
  const [hasMore, setHasMore] = useState(true);
  const [filter, setFilter] = useState({
    search: "",
    status: [],
    invoiceStatus: [],
  });

  // handle filter change
  const handleFilterChange = (name: string, value: string) => {
    setFilter((prev) => ({ ...prev, [name]: value }));
  };

  // fetch data
  const fetchData = useCallback(
    async (page: number = 1, scrolled: boolean = false) => {
      try {
        setLoading(true);
        const response = await getInvoices(
          page,
          process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
          filter,
          user,
          me
        );

        const responseData = response?.data?.data;
        const responseList = response?.data?.data?.invoices;

        if (response?.status === 200) {
          if (scrolled) setInvoices((prev) => [...prev, ...responseList]);
          else setInvoices(responseList);
          setPage({
            page: responseData?.page,
            total: responseData?.totalCount,
          });
          setHasMore(
            responseData?.totalCount >
            page * parseInt(process.env.NEXT_PUBLIC_PAGINATION_LIMIT || "10")
          ); // Check if more data exists
        }
      } catch (error) {
        errorResponseApiHandler(error as AxiosError, router);
      } finally {
        setLoading(false);
        scrolled = false;
      }
    },
    [filter]
  );
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <div>
      {(!user || !me) && (
        <Breadcrumbs breadcrumbs={[{ href: "invoices", text: "Invoices" }]} />
      )}
      <div className="flex items-center justify-between">
        <p
          className={`font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts`}
        >
          All Invoices
        </p>
        <div className="flex items-center space-x-4">
          <TextInput
            type="text"
            label="Search"
            name="search"
            value={filter.search}
            onChange={({ target: { name, value } }) =>
              handleFilterChange(name, value)
            }
          />
        </div>
      </div>
      <div className="flex mt-10 flex-wrap gap-4">
        <div className="min-w-full md:min-w-[98px]">
          <FilterButtonMultiSelect
            filterDropdownMulti
            filterDropdownMultiDesignProps={{
              backgroundColor: "rgba(217, 26, 50, 0.1)",
              textColor: themeColors.colorD91A32,
            }}
            sx={{
              "& .MuiOutlinedInput-notchedOutline": {
                border: "none !important", // Remove the border
              },
            }}
            label="Status"
            value={filter.status} // Ensure value is an array
            onChange={(e) => {
              const { value } = e.target;
              handleFilterChange("status", value);
            }}
            options={[
              { value: "Paid", label: "Paid" },
              { value: "Unpaid", label: "Unpaid" },
            ]}
          />
        </div>
        <div className="min-w-full md:min-w-[98px]">
          <FilterButtonMultiSelect
            filterDropdownMulti
            filterDropdownMultiDesignProps={{
              backgroundColor: "rgba(217, 26, 50, 0.1)",
              textColor: themeColors.colorD91A32,
            }}
            sx={{
              "& .MuiOutlinedInput-notchedOutline": {
                border: "none !important", // Remove the border
              },
            }}
            label="Invoice Status"
            value={filter.invoiceStatus} // Ensure value is an array
            onChange={(e) => {
              const { value } = e.target;
              handleFilterChange("invoiceStatus", value);
            }}
            options={invoiceStatusDropdownData}
          />
        </div>
      </div>

      <div className="mt-8 w-[92vw] md:w-full overflow-x-auto">
        <Table className="border">
          <TableHead className="bg-colorF5F5F5">
            <TableRow>
              <TableCell>User</TableCell>
              <TableCell className="text-right">Total Amount</TableCell>
              <TableCell className="text-right">Paid Amount</TableCell>
              <TableCell className="text-right">Due Amount</TableCell>
              <TableCell className="text-right">Invoice Status</TableCell>
              <TableCell className="text-right">Payment Status</TableCell>
            </TableRow>
          </TableHead>
          {invoices?.map((invoice) => <Item key={invoice?._id} {...invoice} />)}
        </Table>
      </div>
    </div>
  );
}
