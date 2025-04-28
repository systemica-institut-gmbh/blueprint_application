"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AxiosError } from "axios";
import {
  deleteClassification,
  getClassifications,
  updateClassification,
} from "@blueprint/frontend/services/ticket/ticketService";
import { ITicket } from "@blueprint/shared/interfaces/ticket/ticketInterface";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import AutocompleteInput from "@blueprint/frontend/components/autoComplete/autocomplete";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import ClassificationItem from "./classificationItem";
import DeleteConfirmation from "./deleteConfirmation";

export default function ClassificationBox({
  ticket,
  fetchTicketData,
}: {
  ticket: Omit<ITicket, "creatorId"> | null;
  fetchTicketData: () => void;
}) {
  const router = useRouter();
  // Arrays to hold classifications and search terms
  const [classifications, setClassifications] = useState<
    { label: string; value: string }[][]
  >([[], [], [], [], []]);
  const [searchTerms, setSearchTerms] = useState<string[]>([
    "",
    "",
    "",
    "",
    "",
  ]);
  const [page, setPage] = useState<{ pagenum: number; total: number }>({
    pagenum: 1,
    total: 0,
  });
  const [editClassification, setEditClassification] = useState<number | null>(
    null
  );
  const [deleteClassificationId, setDeleteClassificationId] = useState<
    number | null
  >(null);
  const [open, setOpen] = useState(false);
  const [tempValue, setTempValue] = useState<string | null>(null);
  const fetchData = useCallback(
    async (classificationNumber: number, searchValue: string) => {
      try {
        const response = await getClassifications(
          classificationNumber,
          1,
          process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
          searchValue
        );
        const responseData = response?.data?.data;

        if (response?.status === 200) {
          setClassifications((prevClassifications) => {
            const newClassifications = [...prevClassifications];
            newClassifications[classificationNumber - 1] =
              responseData?.list?.map(
                (classification: { name: string; _id: string }) => ({
                  label: classification.name,
                  value: classification._id,
                })
              );
            return newClassifications;
          });
          setPage({
            pagenum: responseData?.page,
            total: responseData?.totalCount,
          });
        }
      } catch (error) {
        errorResponseApiHandler(error as AxiosError, router);
      }
    },
    [ticket?._id]
  );

  useEffect(() => {
    searchTerms.forEach((searchValue, index) => {
      fetchData(index + 1, searchValue);
    });
  }, [fetchData, searchTerms]);

  const handleClassificationChange = async (
    classificationNo: number,
    classificationId: string
  ) => {
    if (!ticket || !classificationNo || !classificationId) return;

    try {
      const response = await updateClassification(
        ticket._id,
        classificationNo.toString(),
        classificationId
      );
      if (response?.status === 200) {
        fetchTicketData();
        setSearchTerms(["", "", "", "", ""]);
        setEditClassification(null);
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    }
  };

  const closeModel = () => {
    setOpen(false);
    setDeleteClassificationId(null);
  };

  const agreeModel = async () => {
    if (!deleteClassificationId) return;
    try {
      const response = await deleteClassification(
        ticket?._id!,
        deleteClassificationId.toString()
      );
      if (response?.status === 200) {
        fetchTicketData();
        setOpen(false);
        setEditClassification(null);
        setDeleteClassificationId(null);
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    }
  };

  return (
    <div className="grid space-x-5 grid-cols-4 gap-24">
      <div>Kategorien</div>
      <div className="col-span-3 pl-5">
        <div className="flex flex-col">
          {[1, 2, 3, 4, 5].map((classificationNumber) => (
            <React.Fragment key={classificationNumber}>
              {editClassification === classificationNumber && (
                <div>
                  <AutocompleteInput
                    label=""
                    disablePortal
                    renderInput={(params) => (
                      <TextInput {...params} label="Search" fullWidth />
                    )}
                    options={classifications[classificationNumber - 1] || []}
                    id="search"
                    onInputChange={(e, value) =>
                      setSearchTerms((prev) => {
                        const newSearchTerms = [...prev];
                        newSearchTerms[classificationNumber - 1] = value;
                        return newSearchTerms;
                      })
                    }
                    onChange={(e, value) => setTempValue(value?.value || "")}
                  />
                  <div className="mt-2 flex justify-end space-x-2">
                    <ButtonPrimary
                      type="button"
                      classes="text-xs !px-2 !py-1 !h-[24px]"
                      text="Update"
                      onClick={() =>
                        handleClassificationChange(
                          classificationNumber,
                          tempValue || ""
                        )
                      }
                    />
                    <ButtonSecondary
                      type="button"
                      classes="text-xs !px-2 !py-1 !h-[24px]"
                      text="Cancel"
                      onClick={() => setEditClassification(null)}
                    />
                  </div>
                </div>
              )}
              {deleteClassificationId === classificationNumber && (
                <DeleteConfirmation
                  agreeModel={agreeModel}
                  closeModel={closeModel}
                  label="classification"
                />
              )}
              {editClassification !== classificationNumber &&
                deleteClassificationId !== classificationNumber &&
                !open && (
                  <ClassificationItem
                    classificationTitle={
                      ticket &&
                      (ticket as any)[`classification${classificationNumber}Id`]
                        ?.name
                    }
                    handleEdit={() => {
                      setEditClassification(classificationNumber);
                      setDeleteClassificationId(null);
                    }}
                    handleDelete={() => {
                      setDeleteClassificationId(classificationNumber);
                      setEditClassification(null);
                    }}
                  />
                )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
