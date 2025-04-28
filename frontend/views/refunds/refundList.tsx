"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import Breadcrumbs from "@blueprint/frontend/components/breadCrumbs/breadCrumbs";
import FilterButtonMultiSelect from "@blueprint/frontend/components/filterButtonMultiSelect/filterButtonMultiSelect";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { RefundStatusEnum } from "@blueprint/shared/interfaces/refund/refundInterface";
import { getRefunds } from "@blueprint/frontend/services/refunds/refundService";
import RefundTable from "./refundTable";

export default function RefundList() {
  const router = useRouter();
  const [isLoading, setLoading] = useState(false);
  const [refunds, setRefunds] = useState([]);
  const [page, setPage] = useState({ page: 1, total: 0 });
  const [hasMore, setHasMore] = useState(true);
  const [filter, setFilter] = useState({
    search: "",
    status: Object.values(RefundStatusEnum),
  });

  // handle filter change
  const handleFilterChange = (name: string, value: any) => {
    setFilter((prev) => ({ ...prev, [name]: value }));
  };

  // fetch data
  const fetchData = useCallback(
    async (page: number = 1, scrolled: boolean = false) => {
      try {
        setLoading(true);
        const response = await getRefunds(
          page,
          process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
          filter
        );

        const responseData = response?.data?.data;
        const responseList = response?.data?.data?.refunds;

        if (response?.status === 200) {
          // if (scrolled) setRefunds((prev: any) => [...prev, ...responseList]);
          // else setRefunds(responseList);
          setRefunds(responseList);
          setPage({
            page: responseData?.page,
            total: responseData?.totalCount,
          });
          setHasMore(
            responseData?.totalCount >
              page * parseInt(process.env.NEXT_PUBLIC_PAGINATION_LIMIT || "10")
          );
        }
      } catch (error) {
        errorResponseApiHandler(error as AxiosError, router);
      } finally {
        setLoading(false);
      }
    },
    [filter]
  );

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const statusOptions = Object.values(RefundStatusEnum).map((status) => ({
    label: status,
    value: status,
  }));

  return (
    <>
      <Breadcrumbs breadcrumbs={[{ href: "", text: "Refunds" }]} />
      <div className="flex items-center justify-between mb-6">
        <p className="font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts">
          All Refunds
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

      <div className="flex mt-4 flex-wrap gap-4">
        {/* Status Filter */}
        <div className="min-w-full md:min-w-[200px]">
          <FilterButtonMultiSelect
            filterDropdownMulti
            filterDropdownMultiDesignProps={{
              backgroundColor: "rgba(217, 26, 50, 0.1)",
              textColor: themeColors.colorD91A32,
            }}
            sx={{
              "& .MuiOutlinedInput-notchedOutline": {
                border: "none !important",
              },
            }}
            label="Status"
            value={filter.status}
            onChange={(e) => {
              const { value } = e.target;
              handleFilterChange("status", value);
            }}
            options={statusOptions}
          />
        </div>
      </div>

      <RefundTable refunds={refunds} fetchData={fetchData} />
    </>
  );
}
