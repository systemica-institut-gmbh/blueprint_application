import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import {
  DeleteIcon,
  EditIcon,
  PencilIcon,
} from "@blueprint/frontend/components/icons/icons";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import AutocompleteInput from "@blueprint/frontend/components/autoComplete/autocomplete";
import { ITicket } from "@shared/interfaces/ticketInterface";
import { AxiosError } from "axios";
import { themeColors } from "constants/colorCodes";
import { AuthContext } from "context/auth.context";
import React, { useCallback, useContext, useEffect, useState } from "react";
import {
  deleteClassification,
  getClassifications,
  updateCategory,
  updateClassification,
} from "services/ticket/ticketService";

export default function ClassificationBox({
  ticket,
  fetchTicketData,
}: {
  ticket: Omit<ITicket, "creatorId"> | null;
  fetchTicketData: () => void;
}) {
  const { state: AuthState } = useContext(AuthContext) || {
    state: { roleData: null }, // Initialize roleData with null
  };
  const [isClassification, setClassification] = useState(false);
  const [classifications1, setClassifications1] = useState<
    { label: string; value: string }[]
  >([]);
  const [classifications2, setClassifications2] = useState<
    { label: string; value: string }[]
  >([]);
  const [classifications3, setClassifications3] = useState<
    { label: string; value: string }[]
  >([]);
  const [classifications4, setClassifications4] = useState<
    { label: string; value: string }[]
  >([]);
  const [classifications5, setClassifications5] = useState<
    { label: string; value: string }[]
  >([]);
  const [page, setPage] = useState({ pagenum: 1, total: 0 });
  const [search1, setSearch1] = useState("");
  const [search2, setSearch2] = useState("");
  const [search3, setSearch3] = useState("");
  const [search4, setSearch4] = useState("");
  const [search5, setSearch5] = useState("");
  const [editClassification, setEditClassification] = useState<number | null>(
    null
  );
  const [deleteClassificationId, setDeleteClassificationId] = useState<
    number | null
  >(null);
  const [open, setOpen] = useState(false);

  // ! fetch classifications 1
  const fetchData1 = useCallback(
    async (pagenum: number = 1) => {
      try {
        const response = await getClassifications(
          1,
          pagenum,
          process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
          search1
        );
        const responseData = response?.data?.data;

        if (response?.status === 200) {
          setClassifications1(
            responseData?.list?.map(
              (classification: { name: string; _id: string }) => ({
                label: classification.name,
                value: classification._id,
              })
            )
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
        const response = await getClassifications(
          2,
          pagenum,
          process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
          search2
        );
        const responseData = response?.data?.data;

        if (response?.status === 200) {
          setClassifications2(
            responseData?.list?.map(
              (classification: { name: string; _id: string }) => ({
                label: classification.name,
                value: classification._id,
              })
            )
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
        const response = await getClassifications(
          3,
          pagenum,
          process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
          search3
        );
        const responseData = response?.data?.data;

        if (response?.status === 200) {
          setClassifications3(
            responseData?.list?.map(
              (classification: { name: string; _id: string }) => ({
                label: classification.name,
                value: classification._id,
              })
            )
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
        const response = await getClassifications(
          4,
          pagenum,
          process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
          search4
        );
        const responseData = response?.data?.data;

        if (response?.status === 200) {
          setClassifications4(
            responseData?.list?.map(
              (classification: { name: string; _id: string }) => ({
                label: classification.name,
                value: classification._id,
              })
            )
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
        const response = await getClassifications(
          5,
          pagenum,
          process.env.NEXT_PUBLIC_PAGINATION_LIMIT,
          search5
        );
        const responseData = response?.data?.data;

        if (response?.status === 200) {
          setClassifications5(
            responseData?.list?.map(
              (classification: { name: string; _id: string }) => ({
                label: classification.name,
                value: classification._id,
              })
            )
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

  const handleClassificationChange = async (
    classificationNo: string,
    classificationId: string
  ) => {
    if (!ticket) return;
    try {
      const response = await updateClassification(
        ticket?._id,
        classificationNo,
        classificationId
      );
      if (response?.status === 200) {
        fetchTicketData();
        setClassification(false);
        setSearch1("");
        setSearch2("");
        setSearch3("");
        setSearch4("");
        setSearch5("");
        setEditClassification(null);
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
      errorResponseApiHandler(error as AxiosError);
    }
  };

  return (
    <div className="grid space-x-5 grid-cols-4">
      <div>Kategorien</div>
      <div className="col-span-3 pl-5">
        <div className="flex flex-col">
          {editClassification === 1 && (
            <AutocompleteInput
              label=""
              disablePortal
              renderInput={(params) => (
                <TextInput {...params} label="Search" fullWidth />
              )}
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
            <div className="border-b pb-2 my-2">
              <div
                className={`interFonts text-color0E0E0E text-sm font-bold mb-1`}
              >
                Are you sure?
              </div>
              <div
                className={`interFonts text-color707070 text-xs font-normal`}
              >
                Are you sure you want to delete this classification?
              </div>
              <div className="pt-2 flex flex-wrap gap-x-3">
                <ButtonSecondary
                  type="button"
                  classes="text-xs !px-2 !py-1 !h-[24px]"
                  text="Cancel"
                  onClick={closeModel}
                />
                <ButtonPrimary
                  type="button"
                  classes="text-xs !px-2 !py-1 !h-[24px]"
                  text="Delete"
                  onClick={agreeModel}
                />
              </div>
            </div>
          )}
          {editClassification !== 1 &&
            deleteClassificationId !== 1 &&
            !open && (
              <div className="flex items-center space-x-2">
                <span className="text-color707070">
                  {ticket?.classification1Id?.name || "N/A"}
                </span>
                <span className="cursor-pointer">
                  <PencilIcon
                    color={themeColors.colorD91A32}
                    className="w-[14px] h-[14px]"
                    cursor="pointer"
                    onClick={() => {
                      setEditClassification(1);
                      setDeleteClassificationId(null);
                    }}
                  />
                </span>
                <span className="cursor-pointer">
                  <DeleteIcon
                    color={themeColors.colorD91A32}
                    className="w-[14px]"
                    cursor="pointer"
                    onClick={() => {
                      setDeleteClassificationId(1);
                      setEditClassification(null);
                    }}
                  />
                </span>
              </div>
            )}
          <>
            {editClassification === 2 && (
              <AutocompleteInput
                label=""
                disablePortal
                renderInput={(params) => (
                  <TextInput {...params} label="Search" fullWidth />
                )}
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
              <div className="border-b pb-2 my-2">
                <div
                  className={`interFonts text-color0E0E0E text-sm font-bold mb-1`}
                >
                  Are you sure?
                </div>
                <div
                  className={`interFonts text-color707070 text-xs font-normal`}
                >
                  Are you sure you want to delete this classification?
                </div>
                <div className="pt-2 flex flex-wrap gap-x-3">
                  <ButtonSecondary
                    type="button"
                    classes="text-xs !px-2 !py-1 !h-[24px]"
                    text="Cancel"
                    onClick={closeModel}
                  />
                  <ButtonPrimary
                    type="button"
                    classes="text-xs !px-2 !py-1 !h-[24px]"
                    text="Delete"
                    onClick={agreeModel}
                  />
                </div>
              </div>
            )}
            {editClassification !== 2 &&
              deleteClassificationId !== 2 &&
              !open && (
                <div className="flex items-center space-x-2">
                  <span className="text-color707070">
                    {ticket?.classification2Id?.name || "N/A"}
                  </span>
                  <span className="cursor-pointer">
                    <PencilIcon
                      color={themeColors.colorD91A32}
                      className="w-[14px] h-[14px]"
                      cursor="pointer"
                      onClick={() => {
                        setDeleteClassificationId(null);
                        setEditClassification(2);
                      }}
                    />
                  </span>
                  <span className="cursor-pointer">
                    <DeleteIcon
                      color={themeColors.colorD91A32}
                      className="w-[14px]"
                      cursor="pointer"
                      onClick={() => {
                        setDeleteClassificationId(2);
                        setEditClassification(null);
                      }}
                    />
                  </span>
                </div>
              )}
          </>
          <>
            {editClassification === 3 && (
              <AutocompleteInput
                label=""
                disablePortal
                renderInput={(params) => (
                  <TextInput {...params} label="Search" fullWidth />
                )}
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
              <div className="border-b pb-2 my-2">
                <div
                  className={`interFonts text-color0E0E0E text-sm font-bold mb-1`}
                >
                  Are you sure?
                </div>
                <div
                  className={`interFonts text-color707070 text-xs font-normal`}
                >
                  Are you sure you want to delete this classification?
                </div>
                <div className="pt-2 flex flex-wrap gap-x-3">
                  <ButtonSecondary
                    type="button"
                    classes="text-xs !px-2 !py-1 !h-[24px]"
                    text="Cancel"
                    onClick={closeModel}
                  />
                  <ButtonPrimary
                    type="button"
                    classes="text-xs !px-2 !py-1 !h-[24px]"
                    text="Delete"
                    onClick={agreeModel}
                  />
                </div>
              </div>
            )}
            {editClassification !== 3 &&
              deleteClassificationId !== 3 &&
              !open && (
                <div className="flex items-center space-x-2">
                  <span className="text-color707070">
                    {ticket?.classification3Id?.name || "N/A"}
                  </span>
                  <span className="cursor-pointer">
                    <PencilIcon
                      color={themeColors.colorD91A32}
                      className="w-[14px] h-[14px]"
                      cursor="pointer"
                      onClick={() => {
                        setDeleteClassificationId(null);
                        setEditClassification(3);
                      }}
                    />
                  </span>
                  <span className="cursor-pointer">
                    <DeleteIcon
                      color={themeColors.colorD91A32}
                      className="w-[14px]"
                      cursor="pointer"
                      onClick={() => {
                        setDeleteClassificationId(3);
                        setEditClassification(null);
                      }}
                    />
                  </span>
                </div>
              )}
          </>
          <>
            {editClassification === 4 && (
              <AutocompleteInput
                label=""
                disablePortal
                renderInput={(params) => (
                  <TextInput {...params} label="Search" fullWidth />
                )}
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
              <div className="border-b pb-2 my-2">
                <div
                  className={`interFonts text-color0E0E0E text-sm font-bold mb-1`}
                >
                  Are you sure?
                </div>
                <div
                  className={`interFonts text-color707070 text-xs font-normal`}
                >
                  Are you sure you want to delete this classification?
                </div>
                <div className="pt-2 flex flex-wrap gap-x-3">
                  <ButtonSecondary
                    type="button"
                    classes="text-xs !px-2 !py-1 !h-[24px]"
                    text="Cancel"
                    onClick={closeModel}
                  />
                  <ButtonPrimary
                    type="button"
                    classes="text-xs !px-2 !py-1 !h-[24px]"
                    text="Delete"
                    onClick={agreeModel}
                  />
                </div>
              </div>
            )}
            {editClassification !== 4 &&
              deleteClassificationId !== 4 &&
              !open && (
                <div className="flex items-center space-x-2">
                  <span className="text-color707070">
                    {ticket?.classification4Id?.name || "N/A"}
                  </span>
                  <span className="cursor-pointer">
                    <PencilIcon
                      color={themeColors.colorD91A32}
                      className="w-[14px] h-[14px]"
                      cursor="pointer"
                      onClick={() => {
                        setDeleteClassificationId(null);
                        setEditClassification(4);
                      }}
                    />
                  </span>
                  <span className="cursor-pointer">
                    <DeleteIcon
                      color={themeColors.colorD91A32}
                      className="w-[14px]"
                      cursor="pointer"
                      onClick={() => {
                        setDeleteClassificationId(4);
                        setEditClassification(null);
                      }}
                    />
                  </span>
                </div>
              )}
          </>
          <>
            {editClassification === 5 && (
              <AutocompleteInput
                label=""
                disablePortal
                renderInput={(params) => (
                  <TextInput {...params} label="Search" fullWidth />
                )}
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
              <div className="border-b pb-2 my-2">
                <div
                  className={`interFonts text-color0E0E0E text-sm font-bold mb-1`}
                >
                  Are you sure?
                </div>
                <div
                  className={`interFonts text-color707070 text-xs font-normal`}
                >
                  Are you sure you want to delete this classification?
                </div>
                <div className="pt-2 flex flex-wrap gap-x-3">
                  <ButtonSecondary
                    type="button"
                    classes="text-xs !px-2 !py-1 !h-[24px]"
                    text="Cancel"
                    onClick={closeModel}
                  />
                  <ButtonPrimary
                    type="button"
                    classes="text-xs !px-2 !py-1 !h-[24px]"
                    text="Delete"
                    onClick={agreeModel}
                  />
                </div>
              </div>
            )}
            {editClassification !== 5 &&
              deleteClassificationId !== 5 &&
              !open && (
                <div className="flex items-center space-x-2">
                  <span className="text-color707070">
                    {ticket?.classification5Id?.name || "N/A"}
                  </span>
                  <span className="cursor-pointer">
                    <PencilIcon
                      color={themeColors.colorD91A32}
                      className="w-[14px] h-[14px]"
                      cursor="pointer"
                      onClick={() => {
                        setDeleteClassificationId(null);
                        setEditClassification(5);
                      }}
                    />
                  </span>
                  <span className="cursor-pointer">
                    <DeleteIcon
                      color={themeColors.colorD91A32}
                      className="w-[14px]"
                      cursor="pointer"
                      onClick={() => {
                        setDeleteClassificationId(5);
                        setEditClassification(null);
                      }}
                    />
                  </span>
                </div>
              )}
          </>
        </div>
      </div>
    </div>
  );
}
