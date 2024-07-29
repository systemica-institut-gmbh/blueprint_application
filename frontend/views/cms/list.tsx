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
import { DeleteIcon, EditIcon, PencilIcon, SettingsIcon } from "@blueprint/frontend/components/icons/icons";
import Button from "@blueprint/frontend/components/button/button";
import Table from "@blueprint/frontend/components/table/table";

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

  const columns = [
    {
      header: "H1",
      key: "h1",
      thClassName: "whitespace-nowrap cursor-pointer",
      tdClassName: "w-[80%]",
      render: (item: any) => (
        <div
          onClick={() => {
            const url = `${item.pageType === 2 ? "/help" : item.pageType === 3 ? "/blog" : "/n"}/${item?.urlTxt}`;
            window.open(url, "_blank");
          }}
        >
          {item.h1}
        </div>
      ),
    },
    {
      header: "",
      render: (item: any) => (
        <div className="flex items-center">
          <span title="Setting" className="cursor-pointer flex justify-end w-full mr-1">
            <SettingsIcon
              width="20"
              height="20"
              color={settingsIcon === item?._id ? themeColors?.colorD91A32 : themeColors?.color707070}
              onClick={(e) => {
                e.stopPropagation(); // Stop propagation to parent onClick
                CMSDispatch({
                  type: "IS_PAGE_SET_OR_KIT",
                  payload: { isPageSetOrKit: true },
                });
                router.push(`/app/cms/edit/settings/${item?._id}`);
              }}
              onMouseEnter={() => setSettingsIcon(item?._id || "")}
              onMouseLeave={() => setSettingsIcon(null)}
            />
          </span>
          <span title="Edit" className="cursor-pointer flex justify-end mr-1">
            <EditIcon
              color={themeColors?.color707070}
              onClick={() => {
                CMSDispatch({
                  type: "IS_PAGE_SET_OR_KIT",
                  payload: { isPageSetOrKit: false },
                });
                router.push(`/app/cms/edit/${item?._id}`);
              }}
            />
          </span>
          <span title={`Löschen`} className={`cursor-pointer flex justify-end`}>
            <DeleteIcon
              color={themeColors?.colorD91A32}
              onClick={() => {
                setOpen(true);
                setDeleteId((item?._id || null) as SetStateAction<null>);
              }}
            />
          </span>
        </div>
      ),
    },
  ];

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
            <Table data={cmsList} columns={columns} />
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
