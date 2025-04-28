"use client";

import React, { useContext } from "react";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { RefundStatusEnum } from "@blueprint/shared/interfaces/refund/refundInterface";
import Table from "@blueprint/frontend/components/table/table";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { TableColumn } from "@blueprint/shared/interfaces/generalInterface";
import PrimaryDropdownSelect from "@blueprint/frontend/components/filterButton/filterButton";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import { AuthContext } from "context/auth.context";

interface RefundTableProps {
  refunds: any[];
  fetchData: () => void;
}

const RefundTable: React.FC<RefundTableProps> = ({ refunds, fetchData }) => {
  const router = useRouter();

  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: null, roleData: null },
  };

  const handleStatusChange = async (refundId: string, status: string) => {
    try {
      // Implement your update status service here
      // const response = await updateRefundStatus(refundId, status);
      // if (response?.status === 200) {
      //   fetchData();
      // }
      console.log("Update status", refundId, status);
      fetchData();
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    }
  };

  // columns
  const columns: TableColumn[] = [
    {
      header: "ID",
      key: "_id",
      sortable: true,
      sortOrder: "ascending",
      thClassName: "!px-2",
      tdClassName: "!px-2",
      render: (item) => (
        <div
          className="cursor-pointer"
          onClick={() => {
            router.push(`/app/refunds/${item?._id}`);
          }}
        >
          {item._id.substring(0, 10)}...
        </div>
      ),
    },
    {
      header: "Amount",
      key: "amount",
      sortable: true,
      sortOrder: "ascending",
      thClassName: "!px-2",
      tdClassName: "!px-2",
      render: (item) => (
        <div
          className="cursor-pointer"
          onClick={() => {
            router.push(`/app/refunds/${item?._id}`);
          }}
        >
          {item.amount}
        </div>
      ),
    },
    {
      header: "Qonto Transaction ID",
      key: "qontoTransactionId",
      thClassName: "!px-2",
      tdClassName: "!px-2",
      render: (item) => (
        <div
          className="cursor-pointer"
          onClick={() => {
            router.push(`/app/refunds/${item?._id}`);
          }}
        >
          {item.qontoTransactionId}
        </div>
      ),
    },
    {
      header: "Note",
      key: "note",
      thClassName: "!px-2",
      tdClassName: "!px-2",
      render: (item) => (
        <div
          className="cursor-pointer"
          onClick={() => {
            router.push(`/app/refunds/${item?._id}`);
          }}
        >
          {item.note || "N/A"}
        </div>
      ),
    },
    {
      header: "Created At",
      key: "createdAt",
      sortable: true,
      sortOrder: "ascending",
      thClassName: "!px-2",
      tdClassName: "!px-2",
      render: (item) => (
        <div
          className="cursor-pointer"
          onClick={() => {
            router.push(`/app/refunds/${item?._id}`);
          }}
        >
          {new Date(item.createdAt).toLocaleString()}
        </div>
      ),
    },
    {
      header: "Status",
      key: "status",
      thClassName: "!px-2",
      tdClassName: "!px-2",
      render: (item) =>
        AuthState?.roleData?.roleType === 3 ? (
          <div
            className="cursor-pointer"
            onClick={() => {
              router.push(`/app/refunds/${item?._id}`);
            }}
          >
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium ${
                item.status === RefundStatusEnum.REFUNDED
                  ? "bg-green-100 text-green-800"
                  : item.status === RefundStatusEnum.PENDING
                    ? "bg-yellow-100 text-yellow-800"
                    : "bg-red-100 text-red-800"
              }`}
            >
              {item.status}
            </span>
          </div>
        ) : (
          <PrimaryDropdownSelect
            label="Status"
            value={item.status}
            bgColor={themeColors.SecondaryBtnColor}
            textColor={themeColors.color0E0E0E}
            filterButtonDesignProps={{
              paddingLeft: "12px !important",
              paddingRight: "28px !important",
              paddingVertical: "5.5px",
              fontSize: "14px",
              iconColor: themeColors.color0E0E0E,
              svgMarginRight: "0px",
            }}
            onChange={(e) => {
              handleStatusChange(item?._id, e.target.value);
            }}
            options={Object.values(RefundStatusEnum).map((status) => ({
              label: status,
              value: status,
            }))}
          />
        ),
    },
    {
      header: "",
      thClassName: "!px-2",
      tdClassName: "!px-2 align-middle",
      actionButtons: {
        edit: {
          display: AuthState?.roleData?.roleType !== 3,
          onClick: (item) => router.push(`/app/refunds/edit/${item?._id}`),
        },
      },
    },
  ];

  return (
    <div className="mt-8 w-[92vw] md:w-full overflow-x-auto">
      <Table columns={columns} data={refunds || []} />
    </div>
  );
};

export default RefundTable;
