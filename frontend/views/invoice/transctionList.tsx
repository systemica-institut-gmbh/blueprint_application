"use client";

import { useContext, useState } from "react";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import Table from "@blueprint/frontend/components/table/table";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { TableColumn } from "@blueprint/shared/interfaces/generalInterface";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import {
  ITransaction,
  TransactionStatusEnum,
} from "@blueprint/shared/interfaces/transaction/transactionInterface";
import PrimaryDropdownSelect from "@blueprint/frontend/components/filterButton/filterButton";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import { AuthContext } from "context/auth.context";
import TransactionCreateOrEditModal from "./transactionCreateOrEditModal";

const TransactionList = ({
  transactions = [],
  fetchData,
  invoiceId,
}: {
  transactions?: ITransaction[];
  fetchData?: () => void;
  invoiceId: string;
}) => {
  const [openTransactionModal, setOpenTransactionModal] = useState(false);

  const router = useRouter();

  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: null, roleData: null },
  };

  // update transaction status
  const handleTransactionStatus = async (
    transactionId: string,
    status: string
  ) => {
    try {
      console.log("status", status);
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    }
  };
  console.log("transactions", transactions);
  // columns
  const columns: TableColumn[] = [
    {
      header: "Invoice ID",
      key: "invoice",
      sortable: true,
      sortOrder: "ascending",
      thClassName: "!px-2",
      tdClassName: "!px-2",
      render: (item) => (
        <div
          className="cursor-pointer"
          onClick={() => {
            router.push(`/app/invoices/${item?.invoice}`);
          }}
        >
          {item.invoice || "N/A"}
        </div>
      ),
    },
    {
      header: "User",
      key: "user",
      thClassName: "!px-2",
      tdClassName: "!px-2",
      render: (item) => (
        <div
          className="cursor-pointer"
          onClick={() => {
            router.push(`/app/users/${item?.user?._id}`);
          }}
        >
          {item.user || "N/A"}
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
        <div>
          {new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "EUR",
          }).format(item.amount)}
        </div>
      ),
    },
    {
      header: "Type",
      key: "type",
      thClassName: "!px-2",
      tdClassName: "!px-2",
      render: (item) => <div className="capitalize">{item.type}</div>,
    },
    {
      header: "Vendor",
      key: "vendor",
      thClassName: "!px-2",
      tdClassName: "!px-2",
      render: (item) => <div className="capitalize">{item.vendor}</div>,
    },
    {
      header: "Refund",
      key: "isRefund",
      thClassName: "!px-2",
      tdClassName: "!px-2",
      render: (item) => <div>{item.isRefund ? "Yes" : "No"}</div>,
    },
    {
      header: "Account Number",
      key: "accountNumber",
      thClassName: "!px-2",
      tdClassName: "!px-2",
      render: (item) => <div>{item.accountNumber || "N/A"}</div>,
    },
    {
      header: "Account Name",
      key: "accountName",
      thClassName: "!px-2",
      tdClassName: "!px-2",
      render: (item) => <div>{item.accountName || "N/A"}</div>,
    },
    {
      header: "Qonto Transaction ID",
      key: "qontoTransactionId",
      thClassName: "!px-2",
      tdClassName: "!px-2",
      render: (item) => <div>{item.qontoTransactionId || "N/A"}</div>,
    },
    {
      header: "Date",
      key: "createdAt",
      sortable: true,
      sortOrder: "descending",
      thClassName: "!px-2",
      tdClassName: "!px-2",
      render: (item) => (
        <div>{new Date(item.createdAt).toLocaleDateString()}</div>
      ),
    },
    {
      header: "Status",
      key: "status",
      thClassName: "!px-2",
      tdClassName: "!px-2 !min-w-[130px]",
      render: (item) =>
        AuthState?.roleData?.roleType === 3 ? (
          <div className="capitalize">{item.status}</div>
        ) : (
          <PrimaryDropdownSelect
            label="Status"
            value={item?.status}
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
              handleTransactionStatus(item?._id, e.target.value);
            }}
            options={[
              { label: "Pending", value: TransactionStatusEnum.PENDING },
              { label: "Completed", value: TransactionStatusEnum.COMPLETED },
              { label: "Cancelled", value: TransactionStatusEnum.DECLINED },
            ]}
          />
        ),
    },
  ];

  return (
    <div className="mt-8 w-[92vw] md:w-full overflow-x-auto">
      {/1|2/.test(AuthState?.roleData?.roleType) && (
        <div className="flex justify-end">
          <ButtonPrimary
            text="Add Transaction"
            onClick={() => {
              setOpenTransactionModal(true);
            }}
          />
          {openTransactionModal && (
            <TransactionCreateOrEditModal
              open={openTransactionModal}
              handleClose={() => setOpenTransactionModal(false)}
              invoiceId={invoiceId}
              onSuccess={() => fetchData?.()}
            />
          )}
        </div>
      )}
      <Table columns={columns} data={transactions} />
    </div>
  );
};

export default TransactionList;
