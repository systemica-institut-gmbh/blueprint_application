import React, { useCallback, useContext, useEffect, useState } from "react";
import { useRouter } from "next/router";
import { AxiosError } from "axios";
import { CMSContext } from "context/cms.context";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { themeColors } from "constants/colorCodes";
import TablePagination from "@blueprint/frontend/components/tablePagination/tablePagination";
import { CMSList } from "@shared/interfaces/cmsInterface";
import { CMSState } from "@shared/interfaces/contextInterface";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { DeleteIcon, EditIcon, SettingsIcon } from "@blueprint/frontend/components/icons/icons";
import Table from "@blueprint/frontend/components/table/table";
import { deleteByIdService, getAllService } from "services/cms/cmsService";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import ButtonDashed from "@blueprint/frontend/components/button/buttonDashed";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import DropdownMultiSelect from "@blueprint/frontend/components/dropdown/dropdownMulti";
import { SelectChangeEvent } from "@mui/material/Select";

interface TableColumn {
  header: string;
  key?: string;
  render?: (item: any) => JSX.Element;
  thClassName?: string;
  tdClassName?: string;
  dropdownOptions?: string[];
  onDropdownChange?: (selectedOption: string) => void;
  sortable?: boolean;
  sortOrder?: "ascending" | "descending";
}

/**
 * CmsList Component
 *
 * Renders a list of CMS items with options to edit, delete, or add new items.
 * Handles fetching data, searching, pagination, and deletion of CMS items.
 *
 * @returns {JSX.Element} The rendered component.
 */
const CmsList: React.FC = () => {
  const router = useRouter();
  const [cmsList, setCmsList] = useState<CMSList[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [pencilIcon, setPencilIcon] = useState<boolean>(false);
  const [settingsIcon, setSettingsIcon] = useState<string | null>(null);
  const [editIcon, setEditIcon] = useState<string | null>(null);
  const [deleteIcon, setDeleteIcon] = useState<string | null>(null);
  const [page, setPage] = useState({ pagenum: 1, total: 0 });
  const [pageType, setPageType] = useState<string[]>([]);

  const { dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {} as CMSState,
    dispatch: () => {},
  };

  /**
   * Fetches CMS list data with pagination and search query.
   * @param {number} pagenum - The page number to fetch.
   */
  const fetchData = useCallback(
    async (pagenum: number = 1) => {
      try {
        const mapping: Record<string, number> = {
          Normal: 1,
          Hilfe: 2,
          Blog: 3,
        };

        const pageTypeFormatted = pageType.map((item) => mapping[item]).join(",");
        const response = await getAllService(pagenum, process.env.NEXT_PUBLIC_PAGINATION_LIMIT, pageTypeFormatted, searchQuery);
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
    [router, searchQuery, pageType]
  );

  useEffect(() => {
    fetchData();
    CMSDispatch({
      type: "IS_PAGE_SET_OR_KIT",
      payload: { isPageSetOrKit: true },
    });
  }, [fetchData]);

  // Navigates to the page for adding a new CMS item.
  const handleAddPage = () => {
    CMSDispatch({ type: "REMOVE_PAGE_DATA" });
    CMSDispatch({ type: "IS_PAGE_SET_OR_KIT", payload: { isPageSetOrKit: true } });
    router.push("/app/cms/kit");
  };

  // Confirms and processes the deletion of a CMS item.
  const agreeModel = async () => {
    try {
      const response = await deleteByIdService(deleteId);
      if (response?.status === 200) {
        setOpen(false);
        setDeleteId(null);
        fetchData();
        toast.custom(<Toast message={response?.data?.message} />);
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    }
  };

  // Closes the confirmation modal without performing any action.
  const closeModel = () => {
    setOpen(false);
    setDeleteId(null);
  };

  // Column definitions for the CMS table
  const columns: TableColumn[] = [
    {
      header: "H1",
      key: "h1",
      sortable: true,
      sortOrder: "ascending",
      thClassName: "whitespace-nowrap",
      tdClassName: "w-[75%]",
      render: (item: any) => (
        <div
          onClick={() => {
            const url = `${item.pageType === 2 ? "/help" : item.pageType === 3 ? "/blog" : "/n"}/${item?.urlTxt}`;
            if (typeof window !== "undefined") {
              window.open(url, "_blank");
            }
          }}
          className="cursor-pointer text-color707070 hover:text-colorD91A32"
        >
          {item.h1}
        </div>
      ),
    },
    {
      header: "Type",
      key: "pageType",
      sortable: true,
      sortOrder: "descending",
      thClassName: "whitespace-nowrap",
      tdClassName: "w-[15%]",
      render: (item: any) => <div className="text-color70707">{item.pageType === 2 ? "Hilfe" : item.pageType === 3 ? "Blog" : "Normal"}</div>,
    },
    {
      header: "",
      tdClassName: "w-[10%]",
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
              color={editIcon === item?._id ? themeColors?.colorD91A32 : themeColors?.color707070}
              onClick={() => {
                CMSDispatch({
                  type: "IS_PAGE_SET_OR_KIT",
                  payload: { isPageSetOrKit: false },
                });
                router.push(`/app/cms/edit/${item?._id}`);
              }}
              onMouseEnter={() => setEditIcon(item?._id || "")}
              onMouseLeave={() => setEditIcon(null)}
            />
          </span>
          <span title={`Löschen`} className={`cursor-pointer flex justify-end`}>
            <DeleteIcon
              color={deleteIcon === item?._id ? themeColors?.colorD91A32 : themeColors?.color707070}
              onClick={() => {
                setOpen(true);
                setDeleteId(item?._id || null);
              }}
              onMouseEnter={() => setDeleteIcon(item?._id || "")}
              onMouseLeave={() => setDeleteIcon(null)}
            />
          </span>
        </div>
      ),
    },
  ];

  const searchPageTypeInputs = () => {
    return (
      <>
        <DropdownMultiSelect
          label="Type"
          fullWidth
          value={pageType || ""}
          onChange={(e: SelectChangeEvent<string[]>) => {
            const { value } = e.target;
            setPageType(
              // On autofill we get a stringified value.
              typeof value === "string" ? value.split(",") : value
            );
          }}
          options={[
            { label: "Normal", value: "Normal" },
            { label: "Hilfe", value: "Hilfe" },
            { label: "Blog", value: "Blog" },
          ]}
        />
        <TextInput type="text" label="Suche" name="Suche" value={searchQuery || ""} onChange={(e) => setSearchQuery(e.target.value)} />
      </>
    );
  };
  console.log("page", page);
  return (
    <>
      <Breadcrumbs breadcrumbs={[{ href: "", text: "Webadmin" }]} />
      {!open && (
        <>
          <div className="flex items-center justify-between pb-3">
            <p className={`font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts xs:pr-0 sm:pr-4`}>Webadmin</p>
            <div className="xs:hidden sm:grid sm:grid-cols-2 sm:gap-4">{searchPageTypeInputs()}</div>
          </div>
          <div className="xs:grid sm:hidden grid-cols-1 gap-4 mt-4 mb-2">{searchPageTypeInputs()}</div>

          {page?.total > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-1 mb-[-15px]">
              <TablePagination
                count={page?.total || 0}
                page={(page?.pagenum || 1) - 1}
                rowsPerPage={parseInt(process.env.NEXT_PUBLIC_PAGINATION_LIMIT || "10")}
                onPageChange={(newPage) => fetchData(newPage)}
              />
            </div>
          )}

          {cmsList?.length === 0 && <div className="h-8"></div>}

          {cmsList?.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-1">
              <Table data={cmsList} columns={columns} />
            </div>
          )}
          <ButtonDashed
            text="Bitte klicken, um ein neues Element hinzuzufügen."
            containerClasses={`w-full !py-3`}
            isPencilIconVisible
            pencilIconColor={pencilIcon ? themeColors?.colorD91A32 : "#fff"}
            onClick={pencilIcon ? handleAddPage : () => {}}
            onMouseEnter={() => setPencilIcon(true)}
            onMouseLeave={() => setPencilIcon(false)}
          />
        </>
      )}

      {open && (
        <>
          <div className={`interFonts text-color0E0E0E text-4xl font-bold pb-10`}>Aktion überprüfen</div>
          <div className={`interFonts text-color707070 text-base font-normal`}>
            Bitte überprüfen Sie Ihre Aktion. Die von Ihnen beabsichtigte Aktion kann nicht rückgängig gemacht werden.
          </div>
          <div className="pt-6">
            <ButtonSecondary type="button" text="Abbrechen" onClick={closeModel} />
            <ButtonPrimary type="button" text="Bestätigen" onClick={agreeModel} classes="ml-6" />
          </div>
        </>
      )}
    </>
  );
};

export default CmsList;
