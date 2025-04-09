"use client";

import { ISubscription } from "./billings";
import Link from "next/link";

// format currency
const formatCurrency = (amount: number, currency = "EUR") => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount || 0);
};

// format date
const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

// calculate days remaining from current date to end date
const calculateDaysRemaining = (endDate: string) => {
  const end = new Date(endDate);
  const today = new Date();

  // Reset time part for accurate day calculation
  end.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  return Math.max(
    0,
    Math.ceil((end.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
  );
};

export default function SubscriptionCard({
  currentPlan,
  setCurrentPlans,
}: {
  currentPlan: ISubscription;
  setCurrentPlans: React.Dispatch<React.SetStateAction<ISubscription[]>>;
}) {
  return (
    <>
      <div className="bg-white relative border-[1px] overflow-hidden border-AddMoreBtnBorder hover:border-color707070 p-6 flex flex-col">
        {/* Subscription Name */}
        <h2 className="text-2xl font-bold text-color0E0E0E mb-4">
          {currentPlan?.product?.name}
        </h2>

        <div className="flex flex-col flex-1">
          <div className="space-y-4 flex-1">
            {/* Plan Type */}
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Plan Type</span>
              <span className="font-semibold">{currentPlan?.product.type}</span>
            </div>

            {/* invoice */}
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Running Invoice</span>
              <Link
                href={`/admin/invoices/${currentPlan?._id}`}
                className="font-semibold text-colorD91A32"
              >
                {currentPlan?.invoiceId}
              </Link>
            </div>

            {/* invoice amount */}
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Amount</span>
              <span className="font-semibold">
                {formatCurrency(currentPlan?.amount)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Paid</span>
              <span className="font-semibold">
                {formatCurrency(currentPlan?.paidAmount)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Due</span>
              <span className="font-semibold">
                {formatCurrency(currentPlan?.dueAmount)}
              </span>
            </div>

            {/* Status */}
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Status</span>
              <span
                className={`px-3 py-1 rounded-full text-sm ${currentPlan?.subscription?.status === "Active"
                  ? "bg-green-100 text-green-800 border border-green-300"
                  : "bg-red-100 text-red-800 border border-red-300"
                  }`}
              >
                {currentPlan?.subscription?.status}
              </span>
            </div>

            {/* Next Billing Date */}
            {currentPlan.product.type !== "Ad Hoc" && (
              <div className="p-4 bg-gray-50 mt-4">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-PrimaryBtnColor rounded-full mr-2"></div>
                  <p className="text-sm text-gray-600">
                    {calculateDaysRemaining(currentPlan?.endedAt)
                      ? `Your next billing cycle starts in ${calculateDaysRemaining(currentPlan?.endedAt)} day${calculateDaysRemaining(currentPlan?.endedAt) > 1
                        ? "s"
                        : ""
                      }`
                      : "Your subscription has expired"}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Cancel Subscription Modal */}
      {/* {openCancelSubscription && (
        <CancelSubscription
          open={openCancelSubscription}
          handleClose={() => setOpenCancelSubscription(false)}
          subscriptionId={currentPlan._id}
          setCurrentPlans={setCurrentPlans}
          cancelCost={
            currentPlan.product.type === ProductTypeEnum.ADHOC
              ? currentPlan.product.cancellationCost
              : currentPlan.product.withdrawalCost
          }
          productType={currentPlan.product.type}
        />
      )} */}
    </>
  );
}
