import { useRouter } from "next/router";
import { useCallback, useState } from "react";
import { AxiosError } from "axios"
import { themeColors } from "constants/colorCodes"
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler"
import Table from "@blueprint/frontend/components/table/table"
import ButtonDashed from "@blueprint/frontend/components/button/buttonDashed"
import TablePagination from "@blueprint/frontend/components/tablePagination/tablePagination";
import { TableColumn } from "@shared/interfaces/generalInterface"

const ServicesList = () => {
    const router = useRouter();
    const [page, setPage] = useState({ pagenum: 1, total: 0 });
    const [list, setList] = useState([/* { title: "asdasd" } */]);
    const [pencilIcon, setPencilIcon] = useState<boolean>(false);

    // Navigates to the page for adding a new CMS item.
    const handleAddPage = () => {
        // CMSDispatch({ type: "REMOVE_PAGE_DATA" });
        // CMSDispatch({ type: "IS_PAGE_SET_OR_KIT", payload: { isPageSetOrKit: true } });
        router.push("/app/scheduling/services/add");
    };

    const fetchData = useCallback(
        async (pagenum: number = 1) => {
            try {
                console.log('true', true)
            } catch (error) {
                errorResponseApiHandler(error as AxiosError, router);
            }
        },
        []
    );

    // Column definitions for the CMS table
    const columns: TableColumn[] = [
        {
            header: "Terminangebot",
            key: "title",
            sortable: true,
            sortOrder: "ascending",
            tdClassName: "w-[75%]",
            render: (item: any) => (
                <div
                    onClick={() => {
                        // const url = `${item.pageType === 2 ? "/help" : item.pageType === 3 ? "/blog" : "/n"}/${item?.urlTxt}`;
                        // if (typeof window !== "undefined") {
                        //     window.open(url, "_blank");
                        // }
                    }}
                    className="cursor-pointer text-color707070 hover:text-colorD91A32">
                    {item.title}
                </div>
            ),
        },
        {
            header: "",
            tdClassName: "w-[10%]",
            actionButtons: {
                edit: {
                    display: true,
                    onClick: (item) => {
                        // router.push(`/app/cms/edit/${item?._id}`);
                    },
                },
                delete: {
                    display: true,
                    onClick: (item) => {
                        // setOpen(true);
                        //     setDeleteId(item?._id || null);
                    },
                },
            },
        },
    ];

    return (
        <>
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

            {list?.length === 0 && <div className="h-8"></div>}

            {list?.length > 0 && (
                <div className="grid grid-cols-1 lg:grid-cols-1">
                    <Table data={list} columns={columns} />
                </div>
            )}
            <ButtonDashed
                text="Bitte klicken, um ein neues Element hinzuzufügen."
                containerClasses={`w-full !py-3`}
                isPencilIconVisible
                pencilIconColor={pencilIcon ? themeColors?.colorD91A32 : "#fff"}
                onClick={pencilIcon ? handleAddPage : () => { }}
                onMouseEnter={() => setPencilIcon(true)}
                onMouseLeave={() => setPencilIcon(false)}
            />
        </>
    )
}

export default ServicesList