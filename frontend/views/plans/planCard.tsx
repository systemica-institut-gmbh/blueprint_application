"use client";

import { useRouter } from "next/navigation";
import {
  PlanCardInterface,
  ProductTypeEnum,
} from "@blueprint/shared/interfaces/product/productInterface";
import { useState } from "react";
import axiosInstance from "@blueprint/frontend/utils/axiosInstance";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { AxiosError } from "axios";
import ReferralModal from "./referralModal";

// format currency
const formatCurrency = (amount: number, currency = "EUR") => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount);
};

export default function PlanCard({ plan }: { plan: PlanCardInterface }) {
  const [isReferralModalOpen, setIsReferralModalOpen] = useState(false);
  const [referralButtonText, setReferralButtonText] = useState("Refer");
  const router = useRouter();

  const handleReferralClick = async () => {
    try {
      const response = await axiosInstance.post("/referrals", {
        product: plan._id,
      });

      if (response?.status === 200) {
        // Generate the referral link
        const referralLink = `${window.location.origin}/checkout/${plan._id}?referredCode=${response?.data?.data?.code}`;

        // Copy to clipboard
        await navigator?.clipboard?.writeText(referralLink);

        // Update button text temporarily
        setReferralButtonText("Copied!");
        toast.custom(<Toast message={"Copied to clipboard"} />);
        setTimeout(() => setReferralButtonText("Refer"), 2000);
      }
    } catch (error) {
      console.error("Error creating referral:", error);
      const axiosError = error as AxiosError<{ error: string }>;
      toast.custom(<Toast message={axiosError?.response?.data?.error || ""} />);
      setReferralButtonText("Error");
      setTimeout(() => setReferralButtonText("Refer"), 2000);
    }
  };

  return (
    <>
      <div
        className={`bg-white border-[1px] border-colorD91A32 hover:border-color707070 p-6 flex flex-col relative`}
      >
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-color0E0E0E">{plan.name}</h2>
          </div>
          <div className="mt-4">
            {plan.type !== ProductTypeEnum.SUMMARY && (
              <span className="text-4xl font-bold">
                {formatCurrency(plan.price || 0)}
              </span>
            )}
            {plan.type === ProductTypeEnum.SUMMARY && (
              <span className="text-4xl font-bold">Summary Monthly</span>
            )}

            {plan.type === ProductTypeEnum.SUBSCRIPTION && (
              <span className="text-gray-600">{"/month"}</span>
            )}

            {plan.type === ProductTypeEnum.ADHOC && (
              <span className="text-gray-600">{"/Lifetime"}</span>
            )}
            <div>
              {plan.description && (
                <p className="text-gray-600">{plan.description}</p>
              )}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4">
          <div className="flex flex-col gap-4">
            {plan.features.map(
              (feature: { name: string }, featureIndex: number) => (
                <div key={featureIndex} className="flex items-center">
                  <svg
                    className={`w-5 h-5 bg-PrimaryBtnColor text-white rounded-full p-1 mr-2`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    ></path>
                  </svg>
                  <span>{feature.name}</span>
                </div>
              )
            )}
          </div>
        </div>
        <div className="mt-4">
          {plan?.type === "Ad Hoc" ? (
            <p className="text-sm text-gray-600">
              {plan?.withdrawalPeriod === -1
                ? "This subscription plan can be cancelled at any time with no withdrawal period."
                : plan?.withdrawalPeriod !== undefined
                  ? `This subscription plan can be cancelled at any time with a withdrawal period of ${plan.withdrawalPeriod} day${plan.withdrawalPeriod > 1 ? "s" : ""}.`
                  : "Withdrawal period is not specified."}
              Withdrawal fee for the plan is{" "}
              {formatCurrency(plan?.withdrawalCost ?? 0)}.
            </p>
          ) : (
            <p className="text-sm text-gray-600">
              {plan?.cancellationPeriod === -1
                ? "This subscription plan can be cancelled at any time with no cancellation period."
                : plan?.cancellationPeriod !== undefined
                  ? `This subscription plan can be cancelled at any time with a cancellation period of ${plan.cancellationPeriod} day${plan.cancellationPeriod > 1 ? "s" : ""}.`
                  : "Cancellation period is not specified."}
              Cancellation fee for the plan is{" "}
              {formatCurrency(plan?.cancellationCost ?? 0)}.
            </p>
          )}
        </div>

        <div className="flex gap-4 mt-4">
          <button
            className={`w-full disabled:bg-neutral-200 bg-PrimaryBtnColor ${plan.currentlySubscribed ? "text-black cursor-not-allowed" : "text-white"} hover:bg-[#c11729] py-2 px-4 transition duration-200`}
            disabled={plan.currentlySubscribed}
            onClick={() => router.push(`/checkout/${plan._id}`)}
          >
            {plan.currentlySubscribed ? "Active" : "Subscribe"}
          </button>
          <button
            className={`w-full border-[1px] border-Primbg-PrimaryBtnColor hover:text-white text-colorD91A32 hover:bg-[#c11729] py-2 px-4 transition duration-200`}
            onClick={handleReferralClick}
          >
            {referralButtonText}
          </button>
        </div>
      </div>

      {isReferralModalOpen && (
        <ReferralModal
          open={isReferralModalOpen}
          handleClose={() => setIsReferralModalOpen(false)}
          productId={plan._id}
          productType={plan.type}
        />
      )}
    </>
  );
}
