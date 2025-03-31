"use client";

import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { AxiosError } from "axios";
import Breadcrumbs from "@blueprint/frontend/components/breadCrumbs/breadCrumbs";
import { useRouter } from "next/navigation";
import { useContext, useEffect, useState } from "react";
import { getMySubscriptionPlan } from "@blueprint/frontend/services/subscriptionPlan/subscriptionPlanService";
import { SubscriptionStatusEnum } from "@blueprint/shared/interfaces/subscriptionInterface";
import { AuthContext } from "context/auth.context";
import SubscriptionCard from "./subscriptionCard";
import InvoiceList from "views/invoice/invoices";
export interface IProduct {
  _id: string;
  name: string;
  price: number;
  type: string;
  withdrawalPeriod: number;
  withdrawalCost: number;
  cancellationPeriod: number;
  cancellationCost: number;
}
export interface ISubscription {
  _id: string;
  invoiceId: string;
  product: IProduct;
  startedAt: string;
  endedAt: string;
  status: SubscriptionStatusEnum;
  type: string;
  renewal: boolean;
  amount: number;
  paidAmount: number;
  dueAmount: number;
  subscription: ISubscription;
}

export default function Billings() {
  const { state: AuthState } = useContext(AuthContext) || {
    state: { roleData: null },
  };
  const router = useRouter();
  const [currentPlans, setCurrentPlans] = useState<ISubscription[]>([]);
  const [currentInvoice, setCurrentInvoice] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const fetchCurrentPlan = async () => {
    try {
      const response = await getMySubscriptionPlan();
      setCurrentPlans(response.data.data?.subscriptions);
      setCurrentInvoice(response.data.data?.invoice);
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCurrentPlan();
  }, []);

  if (isLoading) {
    return <div className="animate-pulse">Loading...</div>;
  }

  return (
    <>
      <Breadcrumbs
        breadcrumbs={[
          { href: "/app/user-settings", text: "Kontoeinstellungen" },
          { href: "subscription", text: "Subscription" },
        ]}
      />
      <div className="flex items-center justify-between">
        <p className="font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts">
          Subscription
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        {/* No Active Subscription */}
        {currentPlans.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-8 bg-gray-50 border border-AddMoreBtnBorder hover:border-color707070 border-dashed">
            <div className="text-gray-400 text-lg mb-4">
              No Active Subscription
            </div>
            <p className="text-sm text-gray-500 text-center mb-4">
              You currently don't have any active subscription plans. Subscribe
              to access premium features.
            </p>
            <button
              onClick={() => router.push("/plans")}
              className="bg-PrimaryBtnColor text-white py-2 px-6 hover:bg-PrimaryHoverBtnColor transition duration-200"
            >
              View Plans
            </button>
          </div>
        ) : (
          <>
            {currentPlans.map((currentPlan) => (
              <SubscriptionCard
                key={currentPlan._id}
                currentPlan={currentPlan}
                setCurrentPlans={setCurrentPlans}
              />
            ))}
          </>
        )}
      </div>
      <div className="mt-8">
        <InvoiceList me />
      </div>
    </>
  );
}
