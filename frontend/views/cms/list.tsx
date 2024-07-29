import React, { SetStateAction, useCallback, useContext, useEffect, useState } from "react";
import { useRouter } from "next/router";
import { AxiosError } from "axios";
import toast from "react-hot-toast";
import { CMSContext } from "context/cms.context";
import axiosInstance from "utils/axiosInstance";
import Toast from "@blueprint/frontend/components/toast/toast";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { themeInputSizes } from "constants/inputSizes";
import { themeColors } from "constants/colorCodes";
import TablePagination from "@blueprint/frontend/components/tablePagination/tablePagination";
import { CMSList } from "@main/shared/interfaces/cmsInterface";
import { CMSState } from "@main/shared/interfaces/contextInterface";
import { errorResponseApiHandler } from "utils/errorResponseApiHandler";
import { PencilIcon } from "components/cms/icons/icons";
import Button from "@blueprint/frontend/components/button/button";

const CmsList: React.FC = () => {
  const [cmsList, setCmsList] = useState<CMSList[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const router = useRouter();
  const [editIcon, setEditIcon] = useState<boolean>(false);
  const [settingsIcon, setSettingsIcon] = useState<string | null>(null);
  const [page, setPage] = useState({ pagenum: 1, total: 0 });

  const { dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {} as CMSState,
    dispatch: () => {},
  };

  const fetchData = useCallback(
    async (pagenum: number) => {
      try {
        const response = await axiosInstance.get(`/cms/getAll?page=${pagenum}&limit=${process.env.NEXT_PUBLIC_PAGINATION_LIMIT}&search=${searchQuery.trim()}`);
        const responseData = response?.data?.data;
        if (response?.status === 200) {
          setCmsList(responseData?.list);
          setPage({
            pagenum: responseData?.page,
            total: responseData?.totalCount,
          });
        }
      } catch (error) {
        errorResponseApiHandler(error as AxiosError, router);
      }
    },
    [router, searchQuery]
  );

  useEffect(() => {
    CMSDispatch({ type: "IS_PAGE_SET_OR_KIT", payload: { isPageSetOrKit: true } });
    fetchData(1);
  }, [CMSDispatch, fetchData, router]);

  const handleAddPage = () => {
    CMSDispatch({ type: "REMOVE_PAGE_DATA" });
    CMSDispatch({ type: "IS_PAGE_SET_OR_KIT", payload: { isPageSetOrKit: true } });
    router.push("/app/cms/kit");
  };

  const agreeModel = async () => {
    try {
      const response = await axiosInstance.delete(`/cms/deleteById`, { data: { id: deleteId } });
      if (response?.status === 200) {
        setOpen(false);
        setDeleteId(null);
        fetchData(1);
        toast.custom(<Toast message={response?.data?.message} />);
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    }
  };

  const closeModel = () => {
    setOpen(false);
    setDeleteId(null);
  };

  return (
    <>
      {!open && (
        <>
          <div className="flex items-center justify-between mb-3">
            <p className={`font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts`}>Webadmin</p>
            <div className="xs:hidden sm:block">
              <TextInput type="text" label="Suche" name="Suche" value={searchQuery || ""} onChange={(e) => setSearchQuery(e.target.value)} />
            </div>
          </div>
          <div className="xs:block sm:hidden mt-4 mb-2">
            <TextInput type="text" label="Suche" name="Suche" value={searchQuery || ""} onChange={(e) => setSearchQuery(e.target.value)} fullWidth />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-1 mb-[-15px]">
            <TablePagination
              count={page?.total || 0} // Replace with your total count
              page={(page?.pagenum || 1) - 1}
              rowsPerPage={parseInt(process.env.NEXT_PUBLIC_PAGINATION_LIMIT || "10")}
              onPageChange={fetchData}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-1">
            <div className="overflow-x-auto">
              <table className="w-full border-separate" style={{ borderSpacing: "0 15px" }}>
                {cmsList?.length > 0 && (
                  <thead className={`text-left bg-colorF3F3F3 text-color3C3C3C`}>
                    <tr>
                      <th
                        className={`border border-r-0 border-colorD6D8DC interFonts text-base font-normal px-3 py-3 whitespace-nowrap cursor-pointer ${
                          themeInputSizes?.InputStyle === 2 ? "rounded-tl-md rounded-bl-md" : ""
                        }`}
                      >
                        <div className="flex">
                          <span className="mr-1">H1</span>
                        </div>
                      </th>
                      <th
                        className={`border border-l-0 border-colorD6D8DC interFonts text-base font-normal px-3 py-3 ${
                          themeInputSizes?.InputStyle === 2 ? "rounded-tr-md rounded-br-md" : ""
                        }`}
                      ></th>
                    </tr>
                  </thead>
                )}
                <tbody>
                  {cmsList?.length > 0 &&
                    cmsList?.map((item, i) => {
                      return (
                        <tr className={`text-base font-normal text-color707070`} key={i}>
                          <td
                            className={`border border-r-0 border-colorD6D8DC px-3 py-3 align-top w-[80%] ${
                              themeInputSizes?.InputStyle === 2 ? "rounded-tl-md rounded-bl-md" : ""
                            }`}
                          >
                            <div
                              onClick={() => {
                                const url = `${item.pageType === 2 ? "/help" : item.pageType === 3 ? "/blog" : "/n"}/${item?.urlTxt}`;
                                window.open(url, "_blank");
                              }}
                            >
                              <p className={`flex text-base font-normal text-color707070`}>{item?.h1 || ""}</p>
                            </div>
                          </td>
                          <td
                            className={`border-l-0 border border-colorD6D8DC px-3 py-3 align-top w-[20%] ${
                              themeInputSizes?.InputStyle === 2 ? "rounded-tr-md rounded-br-md" : ""
                            }`}
                          >
                            <div className="flex items-center">
                              <span title="Bearbeiten" className="cursor-pointer flex justify-end w-full mr-1">
                                <svg
                                  onClick={(e) => {
                                    e.stopPropagation(); // Stop propagation to parent onClick
                                    CMSDispatch({
                                      type: "IS_PAGE_SET_OR_KIT",
                                      payload: { isPageSetOrKit: true },
                                    });
                                    router.push(`/app/cms/edit/settings/${item?._id}`);
                                  }}
                                  width="20"
                                  height="20"
                                  viewBox="0 0 16 16"
                                  fill="none"
                                  xmlns="http://www.w3.org/2000/svg"
                                  onMouseEnter={() => setSettingsIcon(item?._id || "")}
                                  onMouseLeave={() => setSettingsIcon(null)}
                                >
                                  <path
                                    d="M8 11C9.65685 11 11 9.65685 11 8C11 6.34315 9.65685 5 8 5C6.34315 5 5 6.34315 5 8C5 9.65685 6.34315 11 8 11Z"
                                    stroke={settingsIcon === item?._id ? themeColors?.colorD91A32 : themeColors?.color707070}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                  <path
                                    d="M11.4787 4.06785C11.6389 4.20962 11.7902 4.36098 11.932 4.5211L13.6397 4.76495C13.9166 5.24717 14.1301 5.76311 14.2749 6.3L13.2402 7.67949C13.2402 7.67949 13.2532 8.10696 13.2403 8.32041L14.2753 9.70032C14.1302 10.2371 13.9163 10.7529 13.6391 11.2349L11.932 11.4788C11.932 11.4788 11.6389 11.7902 11.4788 11.932L11.235 13.6397C10.7528 13.9166 10.2368 14.1301 9.69994 14.2749L8.32054 13.2403C8.10707 13.2532 7.89301 13.2532 7.67954 13.2403L6.29962 14.2753C5.76283 14.1302 5.24703 13.9163 4.765 13.6391L4.5212 11.9321C4.36108 11.7903 4.20971 11.639 4.06794 11.4788L2.36029 11.235C2.08337 10.7528 1.86986 10.2368 1.72506 9.69994L2.75971 8.32046C2.75971 8.32046 2.7467 7.89299 2.75967 7.67954L1.72461 6.29962C1.86977 5.76283 2.08363 5.24702 2.36088 4.765L4.06785 4.5212C4.20962 4.36108 4.36098 4.20971 4.5211 4.06794L4.76495 2.36029C5.24717 2.08337 5.76311 1.86986 6.3 1.72506L7.6794 2.75968C7.89288 2.7467 8.10694 2.7467 8.32041 2.75967L9.70032 1.72461C10.2371 1.86977 10.7529 2.08363 11.2349 2.36088L11.4787 4.06785Z"
                                    stroke={settingsIcon === item?._id ? themeColors?.colorD91A32 : themeColors?.color707070}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              </span>
                              <span
                                title="Bearbeiten"
                                className="cursor-pointer flex justify-end mr-1"
                                onClick={() => {
                                  CMSDispatch({
                                    type: "IS_PAGE_SET_OR_KIT",
                                    payload: { isPageSetOrKit: false },
                                  });
                                  router.push(`/app/cms/edit/${item?._id}`);
                                }}
                              >
                                <svg id="edit" width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path
                                    d="M16 20H12V16L24 4L28 8L16 20Z"
                                    stroke={themeColors?.color707070}
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                  <path d="M21 7L25 11" stroke={themeColors?.color707070} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                  <path
                                    d="M27 15V26C27 26.2652 26.8946 26.5196 26.7071 26.7071C26.5196 26.8946 26.2652 27 26 27H6C5.73478 27 5.48043 26.8946 5.29289 26.7071C5.10536 26.5196 5 26.2652 5 26V6C5 5.73478 5.10536 5.48043 5.29289 5.29289C5.48043 5.10536 5.73478 5 6 5H17"
                                    stroke={themeColors?.color707070}
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              </span>
                              <span
                                title={`Löschen`}
                                className={`cursor-pointer flex justify-end`}
                                onClick={() => {
                                  setOpen(true);
                                  setDeleteId((item?._id || null) as SetStateAction<null>);
                                }}
                              >
                                <svg className="" width="20" height="20" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path
                                    d="M26.9995 7L4.99951 7.00001"
                                    stroke={themeColors?.colorD91A32}
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                  <path d="M13 13V21" stroke={themeColors?.colorD91A32} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                  <path d="M19 13V21" stroke={themeColors?.colorD91A32} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                  <path
                                    d="M25 7V26C25 26.2652 24.8946 26.5196 24.7071 26.7071C24.5196 26.8946 24.2652 27 24 27H8C7.73478 27 7.48043 26.8946 7.29289 26.7071C7.10536 26.5196 7 26.2652 7 26V7"
                                    stroke={themeColors?.colorD91A32}
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                  <path
                                    d="M21 7V5C21 4.46957 20.7893 3.96086 20.4142 3.58579C20.0391 3.21071 19.5304 3 19 3H13C12.4696 3 11.9609 3.21071 11.5858 3.58579C11.2107 3.96086 11 4.46957 11 5V7"
                                    stroke={themeColors?.colorD91A32}
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              </span>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </div>

          <div onMouseEnter={() => setEditIcon(true)} onMouseLeave={() => setEditIcon(false)} onClick={editIcon ? handleAddPage : undefined}>
            <button
              type="button"
              className={`bg-white w-full flex font-normal text-base interFonts text-color707070 items-center justify-center border-[1px] border-dashed border-AddMoreBtnBorder hover:border-AddMoreBtnBorderHover ${
                themeInputSizes?.InputStyle === 2 ? "rounded-md" : ""
              }`}
            >
              <div className="flex items-center">
                <span className="pr-1 py-3">Bitte klicken, um eine neue Modul hinzuzufügen</span>
                <PencilIcon color={editIcon ? themeColors?.colorD91A32 : "#fff"} />
              </div>
            </button>
          </div>
        </>
      )}

      {open && (
        <>
          <div className={`interFonts text-color0E0E0E text-4xl font-bold pb-10`}>Aktion überprüfen</div>
          <div className={`interFonts text-color707070 text-base font-normal`}>
            Bitte überprüfen Sie Ihre Aktion. Die von Ihnen beabsichtigte Aktion kann nicht rückgängig gemacht werden.
          </div>
          <div className="pt-6">
            <Button type="button" text="Abbrechen" color="secondary" onClick={closeModel} />
            <Button type="button" text="Bestätigen" onClick={agreeModel} classes="ml-6" />
          </div>
        </>
      )}
    </>
  );
};

export default CmsList;
