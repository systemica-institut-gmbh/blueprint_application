"use client";

import { getAvailableSubscriptionPlans } from "@blueprint/frontend/services/subscriptionPlan/subscriptionPlanService";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { AxiosError } from "axios";
import Breadcrumbs from "@blueprint/frontend/components/breadCrumbs/breadCrumbs";
import React, { useEffect, useState } from "react";
import { IProductList } from "@blueprint/shared/interfaces/product/productInterface";
import { useRouter } from "next/navigation";
import PlanCard from "./planCard";

export default function Plans() {
  const router = useRouter();
  const [availablePlans, setAvailablePlans] = useState<IProductList[]>([]);

  const fetchAvailablePlans = async () => {
    try {
      const response = await getAvailableSubscriptionPlans();
      setAvailablePlans(response.data.data);
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    }
  };
  useEffect(() => {
    fetchAvailablePlans();
  }, []);
  return (
    <>
      <Breadcrumbs breadcrumbs={[{ href: "plans", text: "Plans" }]} />
      <div className="flex items-center justify-between">
        <p
          className={`font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts`}
        >
          Plans
        </p>
      </div>
      {/* Plans Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        {availablePlans.map((plan) => (
          <PlanCard key={plan._id} plan={plan} />
        ))}
      </div>
    </>
  );
}
