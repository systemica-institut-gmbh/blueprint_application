"use client";

import { useCallback, useEffect, useState } from "react";
import type { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import FilterButtonMultiSelect from "@blueprint/frontend/components/filterButtonMultiSelect/filterButtonMultiSelect";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { getProducts } from "@blueprint/frontend/services/product/productService";
import { IProduct } from "@blueprint/shared/interfaces/product/productInterface";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import { productStatusDropdownData } from "@blueprint/frontend/constants/filterData";
import AppBreadcrumbs from "components/breadCrumbs/breadCrumbs";
import ProductTableList from "./productTableList";

export default function ProductList() {
  const router = useRouter();
  // states
  const [isLoading, setLoading] = useState(false);
  const [products, setProducts] = useState<IProduct[]>([]);
  const [page, setPage] = useState({ page: 1, total: 0 });
  const [hasMore, setHasMore] = useState(true);
  const [filter, setFilter] = useState({
    search: "",
    status: [true, false],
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
        const response = await getProducts(
          page,
          process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
          filter
        );

        const responseData = response?.data?.data;
        const responseList = response?.data?.data?.products;

        if (response?.status === 200) {
          if (scrolled) setProducts((prev) => [...prev, ...responseList]);
          else setProducts(responseList);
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
      <AppBreadcrumbs breadcrumbs={[{ href: "products", text: "Products" }]} />
      <div className="flex items-center justify-between">
        <p
          className={`font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts`}
        >
          All Products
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
            options={productStatusDropdownData}
          />
        </div>
      </div>
      <ProductTableList products={products} fetchData={fetchData} />
    </>
  );
}
