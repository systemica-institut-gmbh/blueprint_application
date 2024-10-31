import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import AutocompleteInput from "@blueprint/frontend/components/autoComplete/autocomplete";
import { ITicket } from "@shared/interfaces/ticketInterface";
import { AxiosError } from "axios";
import React, { useCallback, useEffect, useState } from "react";
import { deleteClassification, getClassifications, updateClassification } from "services/ticket/ticketService";
import ClassificationItem from "./classificationItem";
import DeleteConfirmation from "./DeleteConfirmation";

export default function ClassificationBox({
  ticket,
  fetchTicketData,
}: {
  ticket: Omit<ITicket, "creatorId"> | null;
  fetchTicketData: () => void;
}) {
  const [classifications1, setClassifications1] = useState<{ label: string; value: string }[]>([]);
  const [classifications2, setClassifications2] = useState<{ label: string; value: string }[]>([]);
  const [classifications3, setClassifications3] = useState<{ label: string; value: string }[]>([]);
  const [classifications4, setClassifications4] = useState<{ label: string; value: string }[]>([]);
  const [classifications5, setClassifications5] = useState<{ label: string; value: string }[]>([]);
  const [page, setPage] = useState({ pagenum: 1, total: 0 });
  const [search1, setSearch1] = useState("");
  const [search2, setSearch2] = useState("");
  const [search3, setSearch3] = useState("");
  const [search4, setSearch4] = useState("");
  const [search5, setSearch5] = useState("");
  const [editClassification, setEditClassification] = useState<number | null>(null);
  const [deleteClassificationId, setDeleteClassificationId] = useState<number | null>(null);
  const [open, setOpen] = useState(false);

  // ! fetch classifications 1
  const fetchData1 = useCallback(
    async (pagenum: number = 1) => {
      try {
        const response = await getClassifications(1, pagenum, process.env.NEXT_PUBLIC_PAGINATION_LIMIT, search1);
        const responseData = response?.data?.data;

        if (response?.status === 200) {
          setClassifications1(
            responseData?.list?.map((classification: { name: string; _id: string }) => ({
              label: classification.name,
              value: classification._id,
            }))
          );
          setPage({
            pagenum: responseData?.page,
            total: responseData?.totalCount,
          });
        }
      } catch (error) {
        errorResponseApiHandler(error as AxiosError);
      }
    },
    [ticket?._id, search1]
  );

  useEffect(() => {
    fetchData1();
  }, [fetchData1]);

  // ! fetch classifications 2
  const fetchData2 = useCallback(
    async (pagenum: number = 1) => {
      try {
        const response = await getClassifications(2, pagenum, process.env.NEXT_PUBLIC_PAGINATION_LIMIT, search2);
        const responseData = response?.data?.data;

        if (response?.status === 200) {
          setClassifications2(
            responseData?.list?.map((classification: { name: string; _id: string }) => ({
              label: classification.name,
              value: classification._id,
            }))
          );
          setPage({
            pagenum: responseData?.page,
            total: responseData?.totalCount,
          });
        }
      } catch (error) {
        errorResponseApiHandler(error as AxiosError);
      }
    },
    [ticket?._id, search2]
  );

  useEffect(() => {
    fetchData2();
  }, [fetchData2]);

  // ! fetch classifications 3
  const fetchData3 = useCallback(
    async (pagenum: number = 1) => {
      try {
        const response = await getClassifications(3, pagenum, process.env.NEXT_PUBLIC_PAGINATION_LIMIT, search3);
        const responseData = response?.data?.data;

        if (response?.status === 200) {
          setClassifications3(
            responseData?.list?.map((classification: { name: string; _id: string }) => ({
              label: classification.name,
              value: classification._id,
            }))
          );
          setPage({
            pagenum: responseData?.page,
            total: responseData?.totalCount,
          });
        }
      } catch (error) {
        errorResponseApiHandler(error as AxiosError);
      }
    },
    [ticket?._id, search3]
  );

  useEffect(() => {
    fetchData3();
  }, [fetchData3]);

  const fetchData4 = useCallback(
    async (pagenum: number = 1) => {
      try {
        const response = await getClassifications(4, pagenum, process.env.NEXT_PUBLIC_PAGINATION_LIMIT, search4);
        const responseData = response?.data?.data;

        if (response?.status === 200) {
          setClassifications4(
            responseData?.list?.map((classification: { name: string; _id: string }) => ({
              label: classification.name,
              value: classification._id,
            }))
          );
          setPage({
            pagenum: responseData?.page,
            total: responseData?.totalCount,
          });
        }
      } catch (error) {
        errorResponseApiHandler(error as AxiosError);
      }
    },
    [ticket?._id, search4]
  );

  useEffect(() => {
    fetchData4();
  }, [fetchData4]);

  const fetchData5 = useCallback(
    async (pagenum: number = 1) => {
      try {
        const response = await getClassifications(5, pagenum, process.env.NEXT_PUBLIC_PAGINATION_LIMIT, search5);
        const responseData = response?.data?.data;

        if (response?.status === 200) {
          setClassifications5(
            responseData?.list?.map((classification: { name: string; _id: string }) => ({
              label: classification.name,
              value: classification._id,
            }))
          );
          setPage({
            pagenum: responseData?.page,
            total: responseData?.totalCount,
          });
        }
      } catch (error) {
        errorResponseApiHandler(error as AxiosError);
      }
    },
    [ticket?._id, search5]
  );

  useEffect(() => {
    fetchData5();
  }, [fetchData5]);

  // ! update classification

  const handleClassificationChange = async (classificationNo: string, classificationId: string) => {
    if (!ticket) return;
    try {
      if(classificationNo && classificationId){
        const response = await updateClassification(ticket?._id, classificationNo, classificationId);
        if (response?.status === 200) {
          fetchTicketData();
          setSearch1("");
          setSearch2("");
          setSearch3("");
          setSearch4("");
          setSearch5("");
          setEditClassification(null);
        }
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    }
  };

  const closeModel = () => {
    setOpen(false);
    setDeleteClassificationId(null);
  };

  const agreeModel = async () => {
    if (!deleteClassificationId) return;
    try {
      const response = await deleteClassification(ticket?._id!, deleteClassificationId.toString());
      if (response?.status === 200) {
        fetchTicketData();
        setOpen(false);
        setEditClassification(null);
        setDeleteClassificationId(null);
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    }
  };

  return (
    <div className="grid space-x-6 grid-cols-4 gap-24">
      <div>Kategorien</div>
      <div className="col-span-3 pl-5">
        <div className="flex flex-col">
          {editClassification === 1 && (
            <AutocompleteInput
              label=""
              disablePortal
              renderInput={(params) => <TextInput {...params} label="Search" fullWidth />}
              options={classifications1 || []}
              id="search"
              onInputChange={(e, value) => {
                setSearch1(value);
              }}
              onChange={(e, value) => {
                handleClassificationChange("1", value?.value as string);
              }}
            />
          )}
          {deleteClassificationId === 1 && (
            <DeleteConfirmation agreeModel={agreeModel} closeModel={closeModel} label="classification"/>
          )}
          {editClassification !== 1 && deleteClassificationId !== 1 && !open && (
            <ClassificationItem
              classificationTitle={ticket?.classification1Id?.name}
              handleEdit={() => {
                setEditClassification(1);
                setDeleteClassificationId(null);
              }}
              handleDelete={() => {
                setDeleteClassificationId(1);
                setEditClassification(null);
              }}
            />
          )}
          <>
            {editClassification === 2 && (
              <AutocompleteInput
                label=""
                disablePortal
                renderInput={(params) => <TextInput {...params} label="Search" fullWidth />}
                options={classifications2 || []}
                id="search"
                onInputChange={(e, value) => {
                  setSearch2(value);
                }}
                onChange={(e, value) => {
                  handleClassificationChange("2", value?.value as string);
                }}
              />
            )}
            {deleteClassificationId === 2 && (
              <DeleteConfirmation agreeModel={agreeModel} closeModel={closeModel} label="classification"/>
            )}
            {editClassification !== 2 && deleteClassificationId !== 2 && !open && (
              <ClassificationItem
                classificationTitle={ticket?.classification2Id?.name}
                handleEdit={() => {
                  setDeleteClassificationId(null);
                  setEditClassification(2);
                }}
                handleDelete={() => {
                  setDeleteClassificationId(2);
                  setEditClassification(null);
                }}
              />
            )}
          </>
          <>
            {editClassification === 3 && (
              <AutocompleteInput
                label=""
                disablePortal
                renderInput={(params) => <TextInput {...params} label="Search" fullWidth />}
                options={classifications3 || []}
                id="search"
                onInputChange={(e, value) => {
                  setSearch3(value);
                }}
                onChange={(e, value) => {
                  handleClassificationChange("3", value?.value as string);
                }}
              />
            )}
            {deleteClassificationId === 3 && (
              <DeleteConfirmation agreeModel={agreeModel} closeModel={closeModel} label="classification"/>
            )}
            {editClassification !== 3 && deleteClassificationId !== 3 && !open && (
              <ClassificationItem
                classificationTitle={ticket?.classification3Id?.name}
                handleEdit={() => {
                  setDeleteClassificationId(null);
                  setEditClassification(3);
                }}
                handleDelete={() => {
                  setDeleteClassificationId(3);
                  setEditClassification(null);
                }}
              />
            )}
          </>
          <>
            {editClassification === 4 && (
              <AutocompleteInput
                label=""
                disablePortal
                renderInput={(params) => <TextInput {...params} label="Search" fullWidth />}
                options={classifications4 || []}
                id="search"
                onInputChange={(e, value) => {
                  setSearch4(value);
                }}
                onChange={(e, value) => {
                  handleClassificationChange("4", value?.value as string);
                }}
              />
            )}
            {deleteClassificationId === 4 && (
              <DeleteConfirmation agreeModel={agreeModel} closeModel={closeModel} label="classification"/>
            )}
            {editClassification !== 4 && deleteClassificationId !== 4 && !open && (
              <ClassificationItem
                classificationTitle={ticket?.classification4Id?.name}
                handleEdit={() => {
                  setDeleteClassificationId(null);
                  setEditClassification(4);
                }}
                handleDelete={() => {
                  setDeleteClassificationId(4);
                  setEditClassification(null);
                }}
              />
            )}
          </>
          <>
            {editClassification === 5 && (
              <AutocompleteInput
                label=""
                disablePortal
                renderInput={(params) => <TextInput {...params} label="Search" fullWidth />}
                options={classifications5 || []}
                id="search"
                onInputChange={(e, value) => {
                  setSearch2(value);
                }}
                onChange={(e, value) => {
                  handleClassificationChange("5", value?.value as string);
                }}
              />
            )}
            {deleteClassificationId === 5 && (
              <DeleteConfirmation agreeModel={agreeModel} closeModel={closeModel} label="classification"/>
            )}
            {editClassification !== 5 && deleteClassificationId !== 5 && !open && (
              <ClassificationItem
                classificationTitle={ticket?.classification5Id?.name}
                handleEdit={() => {
                  setDeleteClassificationId(null);
                  setEditClassification(5);
                }}
                handleDelete={() => {
                  setDeleteClassificationId(5);
                  setEditClassification(null);
                }}
              />
            )}
          </>
        </div>
      </div>
    </div>
  );
}
