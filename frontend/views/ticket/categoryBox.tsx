"use client";

import React, { useCallback, useContext, useEffect, useState } from "react";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { Autocomplete } from "@mui/material";
import {
  getTicketCategories,
  updateCategory,
} from "@blueprint/frontend/services/ticket/ticketService";
import { ITicket } from "@blueprint/shared/interfaces/ticket/ticketInterface";
import { EditIcon } from "@blueprint/frontend/components/icons/icons";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import { AuthContext } from "context/auth.context";

export default function CategoryBox({
  ticket,
  fetchTicketData,
}: {
  ticket: Omit<ITicket, "creatorId"> | null;
  fetchTicketData: () => void;
}) {
  const router = useRouter();
  const { state: AuthState } = useContext(AuthContext) || {
    state: { roleData: null }, // Initialize roleData with null
  };
  const [isCategory, setCategory] = useState(false);
  const [categories, setCategories] = useState<
    { label: string; value: string }[]
  >([]);
  const [page, setPage] = useState({ pagenum: 1, total: 0 });
  const [search, setSearch] = useState("");

  // ! fetch data
  const fetchData = useCallback(
    async (pagenum: number = 1) => {
      try {
        const response = await getTicketCategories(
          pagenum,
          process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
          search
        );
        const responseData = response?.data?.data;

        if (response?.status === 200) {
          setCategories(
            responseData?.list?.map(
              (category: { name: string; _id: string }) => ({
                label: category.name,
                value: category._id,
              })
            )
          );
          setPage({
            pagenum: responseData?.page,
            total: responseData?.totalCount,
          });
        }
      } catch (error) {
        errorResponseApiHandler(error as AxiosError, router);
      }
    },
    [ticket?._id, search]
  );

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ! update category

  const handleCategoryChange = async (categoryId: string) => {
    if (!ticket) return;
    try {
      const response = await updateCategory(ticket?._id, categoryId);
      if (response?.status === 200) {
        fetchTicketData();
        setCategory(false);
        setSearch("");
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    }
  };
  return (
    <>
      <div
        className="px-4 py-2 flex justify-between items-center"
        style={{ backgroundColor: themeColors.colorD6D8DC }}
      >
        <span>Category</span>
        {AuthState?.roleData?.roleType !== 3 && (
          <span>
            <EditIcon
              color={themeColors.colorD91A32}
              className="w-4"
              cursor="pointer"
              onClick={() => setCategory(!isCategory)}
            />
          </span>
        )}
      </div>
      {
        <div className="px-4 py-2">
          <p className="text-sm">
            {typeof ticket?.categoryId === "object" &&
            "name" in ticket.categoryId
              ? ticket.categoryId.name
              : "N/A"}
          </p>
        </div>
      }
      {AuthState?.roleData?.roleType !== 3 && isCategory && (
        <Autocomplete
          disablePortal
          renderInput={(params) => (
            <TextInput {...params} label="Search" fullWidth />
          )}
          options={categories || []}
          id="search"
          onInputChange={(e, value) => {
            setSearch(value);
          }}
          onChange={(e, value) => {
            handleCategoryChange(value?.value as string);
          }}
        />
      )}
    </>
  );
}
