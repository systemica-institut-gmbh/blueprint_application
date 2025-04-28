"use client";

import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import Dropdown from "@blueprint/frontend/components/dropdown/dropdown";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import {
  getInvoice,
  updateInvoice,
} from "@blueprint/frontend/services/invoice/invoiceService";
import { InputAdornment } from "@mui/material";
import Breadcrumbs from "@blueprint/frontend/components/breadCrumbs/breadCrumbs";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useContext, useEffect, useState } from "react";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import {
  IInvoiceData,
  InvoiceStatusEnum,
} from "@blueprint/shared/interfaces/invoice/invoiceInterface";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { AxiosError } from "axios";
import { ProductTypeEnum } from "@blueprint/shared/interfaces/product/productInterface";
import { AuthContext } from "context/auth.context";
import TransactionList from "./transctionList";
import CancelInvoice from "views/billing/cancelInvoice";

// TODO: Move to interfaces

export default function Invoice() {
  const { id } = useParams();
  const { state: AuthState } = useContext(AuthContext) || {
    state: { roleData: null },
  };
  const [invoiceData, setInvoiceData] = useState<IInvoiceData | null>(null);
  const router = useRouter();
  //! Form state
  const [status, setStatus] = useState("");
  const [note, setNote] = useState("");

  //! Cancel Subscription Modal
  const [openCancelSubscription, setOpenCancelSubscription] = useState(false);

  //! Fetch invoice data
  const fetchData = useCallback(async () => {
    try {
      const response = await getInvoice(id as string);
      setInvoiceData(response.data.data.invoice);

      // Initialize form state with invoice data
      setStatus(response.data.data.invoice.status || "");
      setNote(response.data.data.invoice.note || "");
    } catch (error) {
      console.log(error);
    }
  }, [id]);

  useEffect(() => {
    if (id) {
      fetchData();
    }
  }, [fetchData, id]);

  //! update invoice
  const handleUpdateInvoice = async () => {
    try {
      const res = await updateInvoice(id as string, {
        status: status as InvoiceStatusEnum,
        note: note,
      });
      console.log(res);
      if (res?.status === 200) {
        toast.custom(<Toast message="Invoice updated successfully!" />);
        // Refresh data after update
        fetchData();
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
      toast.custom(<Toast message="Error updating invoice!" />);
    }
  };

  // const daysSinceStart = Math.ceil(
  //   (new Date().getTime() - new Date(currentPlan?.startedAt).getTime()) /
  //     (1000 * 60 * 60 * 24)
  // );

  // const isWithinWithdrawalPeriod =
  //   currentPlan.product.type === IProductTypeEnum.SUBSCRIPTION &&
  //   daysSinceStart <= (currentPlan?.product?.withdrawalPeriod || 0);

  // const isWithinCancellationPeriod =
  //   currentPlan.product.type === IProductTypeEnum.ADHOC &&
  //   daysSinceStart <= (currentPlan?.product?.cancellationPeriod || 0);

  // // Show cancel button if it's within cancellation period or not a paid subscription
  // const showCancelButton =
  //   isWithinCancellationPeriod && currentPlan.type === "Paid";

  // // Show withdraw button if it's within withdrawal period or not a paid subscription
  // const showWithdrawButton =
  //   isWithinWithdrawalPeriod && currentPlan.type === "Paid";

  return (
    <>
      <Breadcrumbs breadcrumbs={[{ href: "invoice", text: "Invoice" }]} />
      <div className="bg-white p-8 border border-gray-200 max-w-4xl">
        {/* Invoice Header */}
        <div className="flex w-full justify-between mb-8">
          <div className="w-full">
            {/* Invoice Header */}
            <div className="flex justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-800">INVOICE</h1>
                <p className="text-gray-500">#{invoiceData?.invoiceId}</p>
                <p>
                  <strong>Invoice Date:</strong>{" "}
                  {invoiceData?.createdAt &&
                    new Date(invoiceData.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="text-right">
                <div className="flex justify-end">
                  <img
                    src="/logo.png"
                    alt="Company Logo"
                    className="h-12 mb-4"
                  />
                </div>
              </div>
            </div>
            {/* Invoice Details */}
            <div className="flex justify-between">
              <div className="mt-4">
                <p className="font-semibold">To:</p>
                <p>{invoiceData?.user?.fullName || "N/A"}</p>
                {/* <p>{invoiceData?.user?.email || "client@example.com"}</p> */}
              </div>
            </div>
            {/* Invoice payment Details */}
            <div className="mt-4">
              <p className="font-semibold">Payment Details:</p>
              <p>Payment Method: {invoiceData?.paymentMethod}</p>
            </div>
          </div>
        </div>

        {/* Invoice Items */}
        <div className="mb-8">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-3">Product</th>
                <th className="text-right py-3">Price</th>
                <th className="text-right py-3">Discount %</th>
                <th className="text-right py-3">VAT %</th>
                <th className="text-right py-3">Total</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="py-4">{invoiceData?.product?.name}</td>
                <td className="text-right">
                  {new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: "EUR",
                  }).format(invoiceData?.product?.price || 0)}
                </td>
                <td className="text-right">
                  {invoiceData?.product?.discount || 0}
                </td>
                <td className="text-right">{invoiceData?.product?.vat || 0}</td>
                <td className="text-right">
                  {new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: "EUR",
                  }).format(invoiceData?.totalAmount || 0)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Invoice Summary */}
        <div className="flex justify-end">
          <div className="w-1/3">
            <div className="flex justify-between py-2">
              <span className="font-medium">Status:</span>
              <span>{invoiceData?.status}</span>
            </div>
            <div className="flex justify-between py-2 border-t-2 border-gray-200">
              <span className="font-bold">Total:</span>
              <span className="font-bold">
                {new Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: "EUR",
                }).format(invoiceData?.totalAmount || 0)}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-8 border-t-2 border-gray-200">
          {invoiceData?.note && (
            <p className="text-gray-500">
              <strong>Note: </strong> {invoiceData?.note || "No note provided."}
            </p>
          )}

          {invoiceData?.paymentMethod === "Bank" && (
            <div className="mt-4 text-sm text-gray-500">
              <p>Bank: Test Bank</p>
              <p>IBAN: DE12345678901234567890</p>
              <p>BIC: TESTBIC123</p>
            </div>
          )}
        </div>
      </div>
      <div className="max-w-4xl">
        {/* {invoiceData?.product.type === ProductTypeEnum.SUMMARY &&
        invoiceData?.status !== "Trial" && ( */}
        <ButtonPrimary
          classes="mt-4"
          onClick={() => setOpenCancelSubscription(true)}
        >
          Cancel Invoice
        </ButtonPrimary>
        {/* )} */}
        {/* --------------Update Invoice-------------------- */}
        {/* {/1|2/.test(AuthState?.roleData?.roleType) && (
        <div className="border p-8 border-gray-200 max-w-4xl mt-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <Dropdown
                label="Status"
                options={[
                  { value: InvoiceStatusEnum.PENDING, label: "Pending" },
                  { value: InvoiceStatusEnum.PAID, label: "Paid" },
                  { value: InvoiceStatusEnum.CANCELLED, label: "Cancelled" },
                ]}
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              />
            </div>

            <div className="col-span-2">
              <TextInput
                label="Note"
                multiline
                rows={4}
                fullWidth
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>
          </div>
          <div className="mt-5">
            <ButtonPrimary
              onClick={handleUpdateInvoice}
              text="Update"
              classes="w-28"
            />
          </div>
        </div>
      )} */}
        {/* --------------Transactions-------------------- */}
        <TransactionList
          transactions={invoiceData?.transactions || []}
          invoiceId={id as string}
          fetchData={fetchData}
        />
        {/* cancel invoice */}
        {openCancelSubscription && (
          <CancelInvoice
            open={openCancelSubscription}
            handleClose={() => setOpenCancelSubscription(false)}
            invoiceId={invoiceData?.invoiceId as string}
            // setCurrentPlans={setCurrentPlans}
            cancelCost={
              invoiceData?.product.type === ProductTypeEnum.ADHOC
                ? invoiceData?.product.cancellationCost
                : invoiceData?.product.withdrawalCost
            }
            productType={invoiceData?.product.type as string}
          />
        )}
      </div>
    </>
  );
}
