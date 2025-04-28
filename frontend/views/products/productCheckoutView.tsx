"use client";

import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import H4 from "@blueprint/frontend/components/h4/h4";
import RadioButtonGroup from "@blueprint/frontend/components/radioGroup/radioGroup";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import {
  IProduct,
  ProductTypeEnum,
} from "@blueprint/shared/interfaces/product/productInterface";
import { AxiosError } from "axios";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { getPlan } from "@blueprint/frontend/services/subscriptionPlan/subscriptionPlanService";
import { createPurchases } from "@blueprint/frontend/services/purchases/purchasesService";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { getCouponById } from "@blueprint/frontend/services/coupon/couponService";
import GoCardless from "@blueprint/frontend/components/goCradLess/goCardless";
import axiosInstance from "@blueprint/frontend/utils/axiosInstance";
import { VendorEnum } from "@blueprint/shared/interfaces/transaction/transactionInterface";
import { PaymentMethodEnum } from "@blueprint/shared/interfaces/billingProfile/billingProfileInterface";

export enum TransactionTypeEnum {
  WIRE_TRANSFER = "Wire Transfer",
  DIRECT_DEBIT = "Direct Debit",
}

export enum InvoicePaymentMethodEnum {
  QONTO = "Qonto",
  GOCARDLESS = "Gocardless",
}

const paymentMethodOptions = [
  // { label: "Qonto", value: InvoicePaymentMethodEnum.QONTO },
  { label: "Gocardless", value: InvoicePaymentMethodEnum.GOCARDLESS },
];

const transactionTypeOptions = [
  { label: "Wire Transfer", value: TransactionTypeEnum.WIRE_TRANSFER },
  { label: "Direct Debit", value: TransactionTypeEnum.DIRECT_DEBIT },
];

export default function ProductCheckoutView({
  params,
}: {
  params: { id: string };
}) {
  // states
  const [paymentMethod, setPaymentMethod] = useState<InvoicePaymentMethodEnum>(
    InvoicePaymentMethodEnum.GOCARDLESS
  );
  const [transactionType, setTransactionType] = useState<TransactionTypeEnum>(
    TransactionTypeEnum.WIRE_TRANSFER
  );
  const [isLoading, setLoading] = useState(false);
  const [product, setProduct] = useState<
    IProduct & { _id: string; currentlySubscribed: boolean }
  >();
  const [couponCode, setCouponCode] = useState("");
  const [coupon, setCoupon] = useState<any>(null);
  const [flowId, setFlowId] = useState<string | null>(null);
  const [referralData, setReferralData] = useState<any>(null);

  const router = useRouter();

  const searchParams = useSearchParams();

  const referredCode = searchParams.get("referredCode");

  const currentUser = JSON.parse(
    localStorage.getItem("blueprint application-user-data") || ""
  );

  //! fetch data
  const fetchData = useCallback(async () => {
    try {
      if (!params?.id) return;
      setLoading(true);
      const response = await getPlan(params?.id as string);

      if (response?.status === 200) {
        setProduct(response?.data?.data);
      }
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ error: string }>;
      console.log("error", error);
      toast.custom(<Toast message={axiosError?.response?.data?.error || ""} />);
      errorResponseApiHandler(axiosError, router);
    } finally {
      setLoading(false);
    }
  }, [params?.id]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  //! handle coupon
  const handleCoupon = async () => {
    try {
      const response = await getCouponById(couponCode);
      if (response?.data) {
        setCoupon(response.data.data);
        if (response?.data?.data?.status !== false) {
          toast.custom(<Toast message="Coupon applied successfully!" />);
        } else {
          toast.custom(<Toast message="Invalid coupon code" />);
        }
      }
    } catch (error) {
      console.log("error", error);
      toast.custom(<Toast message="Invalid coupon code" />);
    }
  };

  //! handle purchase
  const handlePurchase = async () => {
    if (!product) return;
    try {
      const response = await createPurchases({
        product: (product?._id || "") as string,
        paymentMethod: PaymentMethodEnum.WIRE_TRANSFER,
        couponCode: couponCode,
        referredCode: referredCode as string,
      });
      if (response?.status === 200) {
        // Redirect to success page or handle success
        console.log("response", response?.data.data.invoice);
        router.push(`/payment/success/${response?.data?.data?.invoice?._id}`);
      }
    } catch (error) {
      const axiosError = error as AxiosError<{ error: string }>;
      console.log("error", error);
      toast.custom(<Toast message={axiosError?.response?.data?.error || ""} />);
      errorResponseApiHandler(axiosError, router);
      console.log("error", error);
    }
  };
  //! handle purchase with go cardless
  const handlePurchaseWithGoCardless = async () => {
    if (!product) return;

    try {
      // setLoading(true);
      const response = await axiosInstance.post("/checkout/flows", {});
      if (response?.data?.data.id) {
        setFlowId(response?.data?.data?.id);
      }
    } catch (error) {
      console.log("error", error);
    }
  };

  //! handle success go cardless
  const handleSuccessGoCardless = async (mandateId: string) => {
    try {
      const response = await createPurchases({
        product: (product?._id || "") as string,
        paymentMethod: PaymentMethodEnum.DIRECT_DEBIT,
        couponCode: couponCode,
        mandateId: mandateId,
        referredCode: referredCode as string,
      });

      if (response?.status === 200) {
        // Redirect to success page or handle success

        router.push(`/payment/success/${response?.data?.data?.invoice?._id}`);
      }
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ error: string }>;
      console.log("error", error);
      toast.custom(<Toast message={axiosError?.response?.data?.error || ""} />);
      errorResponseApiHandler(axiosError, router);
    }
  };

  //! handle purchase with go cardless
  useEffect(() => {
    if (transactionType === TransactionTypeEnum.DIRECT_DEBIT) {
      handlePurchaseWithGoCardless();
    }
  }, [transactionType]);
  //! if have referred code get referred code data
  const getReferredCodeData = async () => {
    const response = await axiosInstance.get(`/referrals/${referredCode}`);
    if (response?.data) {
      setReferralData(response?.data?.data);
    }
  };
  useEffect(() => {
    if (referredCode) {
      getReferredCodeData();
      // setReferredCode(null);
    }
  }, [referredCode]);

  // check if referral user is valid
  const isValidReferralUser =
    referralData && referralData?.user?.email !== currentUser?.email;
  // loading
  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        Loading...
      </div>
    );
  }

  // calculate total price
  const totalPrice =
    product?.type !== ProductTypeEnum.SUMMARY
      ? (product?.price || 0) * (1 - (product?.discount || 0) / 100) +
        ((product?.price || 0) * (product?.vat || 0)) / 100
      : product?.price || 0;
  // calculate subtotal
  const subTotal =
    coupon && coupon?.code && coupon?.status !== false
      ? totalPrice - (totalPrice * (coupon?.discount || 0)) / 100
      : totalPrice;

  return (
    <>
      {/* referral message */}
      {referralData?.referral?.code && isValidReferralUser && (
        <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-lg p-4 mb-6 border border-slate-200">
          <div className="flex items-center gap-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-primary-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="font-medium text-slate-700">
              {`You are invited to enjoy ${referralData?.referral?.product.name || "a trial product"} for ${
                referralData?.user?.userRole == 1 ||
                referralData?.user?.userRole == 2
                  ? "3 billing cycles"
                  : "1 billing cycle"
              } at no cost.`}
            </span>
          </div>
        </div>
      )}
      {/* if product is currently subscribed */}
      {product && product?.currentlySubscribed ? (
        <div className="flex justify-center items-center max-h-[500px]">
          <div className="p-6 shadow-lg border border-PrimaryBtnColor">
            <div className="flex items-center justify-center space-x-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-colorD91A32"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <H4 className="font-bold text-colorD91A32">
                You have already purchased this product
              </H4>
            </div>
            <p className="text-center mt-3 opacity-80">
              You can manage your plans in your account settings
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* if product is free trial available and not referral user */}
          {product?.isFreeTrialAvailable && !isValidReferralUser && (
            <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-lg p-4 mb-6 border border-slate-200">
              <div className="flex items-center gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-primary-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="font-medium text-slate-700">
                  {`Experience ${product?.trialPeriod} ${
                    product?.trialPeriod > 1 ? "days" : "day"
                  } of free access at no cost`}
                </span>
              </div>
            </div>
          )}
          <section className="flex mb-10 ">
            <div className="flex-1">
              <ul>
                <li className="border-b p-4 grid grid-cols-6">
                  <strong className="col-span-2 font-medium">Product</strong>
                  {product?.type === ProductTypeEnum.SUMMARY && (
                    <strong className="col-span-2 font-medium">
                      Description
                    </strong>
                  )}
                  {product?.type !== ProductTypeEnum.SUMMARY && (
                    <>
                      <strong className="text-right font-medium">Price</strong>
                      <strong className="text-right font-medium">
                        Discount
                      </strong>
                      <strong className="text-right font-medium">Vat %</strong>
                      <strong className="text-right font-medium">Total</strong>
                    </>
                  )}
                </li>
                {product && (
                  <>
                    {product?.type === ProductTypeEnum.SUMMARY && (
                      <li className="p-4 grid grid-cols-6">
                        {/* Product Name */}
                        <div className="col-span-2">
                          <H4>{product?.name}</H4>
                        </div>
                        <div className="text-left">
                          {product?.description?.length &&
                          product?.description?.length > 30
                            ? product?.description?.slice(0, 30) + "..."
                            : product?.description}
                        </div>
                      </li>
                    )}
                    {product?.type !== ProductTypeEnum.SUMMARY && (
                      <li className="p-4 grid grid-cols-6">
                        {/* Product Name */}
                        <div className="col-span-2">
                          <H4>{product?.name}</H4>
                        </div>
                        {/* Price */}
                        <div className="text-right">
                          {new Intl.NumberFormat("en-US", {
                            style: "currency",
                            currency: "EUR",
                          }).format(product?.price || 0)}
                        </div>
                        {/* Vat % */}
                        <div className="text-right">{product?.vat || 0}</div>
                        {/* Discount */}
                        <div className="text-right">
                          {product?.discount ? `${product?.discount}` : "0"}
                        </div>
                        {/* Total */}
                        <div className="text-right">
                          {new Intl.NumberFormat("en-US", {
                            style: "currency",
                            currency: "EUR",
                          }).format(totalPrice)}
                        </div>
                      </li>
                    )}
                    <li>
                      <div className="border-t px-4 pt-4 pb-2 grid grid-cols-6">
                        <div className="col-span-4"></div>
                        <div className="text-right col-span-2">
                          {coupon?.code && coupon?.status === false && (
                            <div className="col-span-1 text-right flex items-center justify-end gap-x-2 text-green-600">
                              <strong className="font-medium">
                                Coupon Discount
                              </strong>
                              -{coupon.discount}%
                            </div>
                          )}
                          <strong className="font-medium mr-1">Subtotal</strong>
                          {new Intl.NumberFormat("en-US", {
                            style: "currency",
                            currency: "EUR",
                          }).format(subTotal)}
                        </div>
                      </div>

                      <div className="border-t p-4 grid grid-cols-5">
                        <div className="col-span-4"></div>
                        <div className="text-right">
                          <strong className="font-medium mr-1">Total</strong>
                          {new Intl.NumberFormat("en-US", {
                            style: "currency",
                            currency: "EUR",
                          }).format(subTotal)}
                        </div>
                      </div>
                    </li>
                  </>
                )}
              </ul>
            </div>
            <div className="max-w-sm w-full">
              <div className="p-4 bg-slate-50 border ml-8 rounded">
                <div className="mb-4">
                  <H4 className="mb-2">Payment Method</H4>
                  {/* Payment Method Radio Button */}
                  <RadioButtonGroup
                    label=""
                    options={transactionTypeOptions}
                    value={transactionType}
                    onChange={({ target }) =>
                      setTransactionType(target.value as TransactionTypeEnum)
                    }
                    errorMessage=""
                  />
                </div>

                {/* Coupon Code Input */}
                {product?.type !== ProductTypeEnum.SUMMARY && (
                  <div className="flex items-center justify-between w-full gap-x-2 mt-4">
                    <TextInput
                      label="Coupon Code"
                      className="my-4 w-[80%]"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={handleCoupon}
                      disabled={couponCode.length === 0}
                      className="bg-primary-500 w-[20%] disabled:bg-neutral-400 flex items-center justify-center h-full text-white bg-PrimaryBtnColor px-4 py-3"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="w-6 h-6"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </button>
                  </div>
                )}
                <div className="mt-4">
                  {flowId &&
                    transactionType === TransactionTypeEnum.DIRECT_DEBIT &&
                    process.env.NEXT_PUBLIC_PAYMENT_PROCESSOR ===
                      "GOCARDLESS" && (
                      <GoCardless
                        flowID={flowId}
                        onSuccess={handleSuccessGoCardless}
                        text={
                          product?.isFreeTrialAvailable || isValidReferralUser
                            ? "Start Free Trial"
                            : "Pay with GoCardless"
                        }
                      />
                    )}

                  {transactionType === TransactionTypeEnum.WIRE_TRANSFER && (
                    <ButtonPrimary
                      onClick={handlePurchase}
                      text={
                        product?.isFreeTrialAvailable || isValidReferralUser
                          ? "Start Free Trial"
                          : "Pay Now"
                      }
                      classes="w-full"
                      disabled={false}
                    />
                  )}
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </>
  );
}
