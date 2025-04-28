"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { IInvoiceData } from "@blueprint/shared/interfaces/invoice/invoiceInterface";
import { getInvoice } from "@blueprint/frontend/services/invoice/invoiceService";

export default function PaymentSuccess() {
  const [invoiceData, setInvoiceData] = useState<IInvoiceData | null>(null);
  const router = useRouter();
  const { id } = useParams();

  const fetchData = useCallback(async () => {
    try {
      const response = await getInvoice(id as string);
      setInvoiceData(response.data.data.invoice);
    } catch (error) {
      console.log(error);
    }
  }, [id]);

  useEffect(() => {
    if (id) {
      fetchData();
    }
  }, [fetchData, id]);
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-md w-full p-10 bg-white border border-dashed border-indigo-100">
        <div className="flex flex-col items-center">
          {/* Success Animation */}
          <div className="w-20 h-20 mb-8 relative">
            <div className="absolute inset-0 bg-[#d91a3431] rounded-full"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <svg
                className="w-12 h-12 text-colorD91A32"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          </div>

          <h1 className="text-3xl font-bold text-gray-800 mb-3 text-center">
            Payment Successful!
          </h1>
          <p className="text-gray-600 text-center mb-8 max-w-xs">
            Thank you for your purchase. Your transaction has been completed
            successfully.
          </p>

          {invoiceData && (
            <div className="w-full space-y-4 mb-8">
              <div className="bg-indigo-50 p-4">
                <p className="text-gray-500 text-sm mb-1">Invoice ID</p>
                <p className="text-indigo-700 font-mono font-medium break-all">
                  {invoiceData?.invoiceId}
                </p>
              </div>

              <div className="bg-indigo-50 p-4">
                <p className="text-gray-500 text-sm mb-1">Product Details</p>
                <p className="text-indigo-700 font-medium">
                  {invoiceData?.product?.name} - {invoiceData?.product?.type}
                </p>
                {/* <p className="text-gray-600 text-sm mt-1">
                  {invoiceData.product.description}
                </p> */}
              </div>

              <div className="bg-indigo-50 p-4">
                <p className="text-gray-500 text-sm mb-1">Payment Details</p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Amount:</span>
                    <span className="text-indigo-700 font-medium">
                      {new Intl.NumberFormat("en-US", {
                        style: "currency",
                        currency: "EUR",
                      }).format(invoiceData?.totalAmount || 0)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Payment Method:</span>
                    <span className="text-indigo-700 font-medium">
                      {invoiceData?.paymentMethod}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span className="text-indigo-700 font-medium">
                      {new Date(invoiceData?.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-4 w-full">
            <button
              onClick={() => router.push("/admin/user-settings/subscription")}
              className="flex-1 bg-PrimaryBtnColor hover:bg-PrimaryHoverBtnColor text-white font-medium py-3 px-6 transition-all duration-200"
            >
              View Subscription
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
