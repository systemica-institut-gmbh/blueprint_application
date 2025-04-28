"use client";

import TextInput from "@blueprint/frontend/components/textInput/textInput";
import Breadcrumbs from "@blueprint/frontend/components/breadCrumbs/breadCrumbs";
import { useCallback, useEffect, useState } from "react";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import type { AxiosError } from "axios";
import { getCoupons } from "@blueprint/frontend/services/coupon/couponService";
import { ICoupon } from "@blueprint/shared/interfaces/coupon/couponInterface";
import { useRouter } from "next/navigation";
import CouponTableList from "./couponTableList";

export default function CouponList() {
  // states
  const [isLoading, setLoading] = useState(false);
  const [coupons, setCoupons] = useState<ICoupon[]>([]);
  const [page, setPage] = useState({ page: 1, total: 0 });
  const [hasMore, setHasMore] = useState(true);
  const [filter, setFilter] = useState({
    search: "",
  });
  const router = useRouter();
  // handle filter change
  const handleFilterChange = (name: string, value: string) => {
    setFilter((prev) => ({ ...prev, [name]: value }));
  };

  // fetch data
  const fetchData = useCallback(
    async (page: number = 1, scrolled: boolean = false) => {
      try {
        setLoading(true);
        const response = await getCoupons(
          page,
          process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
          filter
        );

        const responseData = response?.data?.data;
        const responseList = response?.data?.data?.coupons;
        // console.log("responseList", responseList);
        if (response?.status === 200) {
          if (scrolled) setCoupons((prev) => [...prev, ...responseList]);
          else setCoupons(responseList);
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
    <>
      <Breadcrumbs breadcrumbs={[{ href: "coupons", text: "Coupons" }]} />
      <div className="flex items-center justify-between">
        <p
          className={`font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts`}
        >
          All Coupons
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
      <CouponTableList coupons={coupons} fetchData={fetchData} />
    </>
  );
}
