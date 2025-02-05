import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { IProduct } from "@blueprint/shared/interfaces/productInterface";
import { AxiosError } from "axios";
import { useRouter } from "next/router";
import { useCallback, useEffect, useState } from "react";
import { getProduct } from "services/product/productService";

export default function ProductCheckoutView() {
  // states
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
        setProduct(response?.data?.data?.product);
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

  return <div>ProductCheckoutView</div>;
}
