import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/router";
import { AxiosError } from "axios";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import H4 from "@blueprint/frontend/components/h4/h4";
import RadioButtonGroup from "@blueprint/frontend/components/radioGroup/radioGroup";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { IProduct } from "@blueprint/shared/interfaces/productInterface";
import { getProduct } from "@blueprint/frontend/services/product/productService";

const paymentMethodOptions = [{ label: "Qonto", value: "Qonto" }];

export default function ProductCheckoutView() {
  // states
  const [paymentMethod, setPaymentMethod] = useState("Qonto");
  const [isLoading, setLoading] = useState(false);
  const [product, setProduct] = useState<IProduct>();
  const router = useRouter();
  const { id } = router.query;

  // fetch data
  const fetchData = useCallback(async () => {
    try {
      if (!id) return;
      setLoading(true);
      const response = await getProduct(id as string);

      if (response?.status === 200) {
        setProduct(response?.data?.data);
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    } finally {
      setLoading(false);
    }
  }, [id]);
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <section className="flex">
      <div className="flex-1">
        <ul>
          <li className="border-b p-4 grid grid-cols-5">
            <strong className="col-span-2 font-medium">Product</strong>
            <strong className="text-right font-medium">Price</strong>
            <strong className="text-right font-medium">Vat</strong>
            <strong className="text-right font-medium">Total</strong>
          </li>
          {product && (
            <>
              <li className="p-4 grid grid-cols-5">
                <div className="col-span-2">
                  <H4 text={product?.name} />
                  <p className="text-color707070 line-clamp-2">
                    {product?.description}
                  </p>
                </div>
                <div className="text-right">
                  {new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: "EUR",
                  }).format(
                    product?.price -
                    (product?.price * (product?.discount || 0)) / 100
                  )}
                </div>
                <div className="text-right">
                  {new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: "EUR",
                  }).format(product?.vat || 0)}
                </div>
                <div className="text-right">
                  {new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: "EUR",
                  }).format(
                    product?.price -
                    (product?.price * (product?.discount || 0)) / 100 +
                    (product?.vat || 0)
                  )}
                </div>
              </li>
              <li>
                <div className="border-t px-4 pt-4 pb-2 grid grid-cols-5">
                  <div className="col-span-4"></div>
                  <div className="text-right">
                    <strong className="font-medium mr-1">Subtotal</strong>
                    {new Intl.NumberFormat("en-US", {
                      style: "currency",
                      currency: "EUR",
                    }).format(
                      product?.price -
                      (product?.price * (product?.discount || 0)) / 100 +
                      (product?.vat || 0)
                    )}
                  </div>
                </div>
                <div className="px-4 pt-2 pb-4 grid grid-cols-5">
                  <div className="col-span-4"></div>
                  <div className="text-right">
                    <strong className="font-medium mr-1">Shipping Fee</strong>
                    {new Intl.NumberFormat("en-US", {
                      style: "currency",
                      currency: "EUR",
                    }).format(0)}
                  </div>
                </div>
                <div className="border-t p-4 grid grid-cols-5">
                  <div className="col-span-4"></div>
                  <div className="text-right">
                    <strong className="font-medium mr-1">Total</strong>
                    {new Intl.NumberFormat("en-US", {
                      style: "currency",
                      currency: "EUR",
                    }).format(
                      product?.price -
                      (product?.price * (product?.discount || 0)) / 100 +
                      (product?.vat || 0)
                    )}
                  </div>
                </div>
              </li>
            </>
          )}
        </ul>
      </div>
      <div className="max-w-sm w-full">
        <div className="p-4 bg-slate-50 border ml-8 rounded">
          <H4 text="Payment Method" className="mb-4" />
          <RadioButtonGroup
            label=""
            options={paymentMethodOptions}
            value={paymentMethod}
            onChange={({ target }) => setPaymentMethod(target.value)}
            errorMessage={""}
          />
          <TextInput label="Coupon Code" className="my-4 w-full" />
          <ButtonPrimary text="Pay Now" classes="w-full" />
        </div>
      </div>
    </section>
  );
}
