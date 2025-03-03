import { useCallback, useEffect, useState } from "react";
import ProductItem from "./ProductItem";
import { IProduct } from "@blueprint/shared/interfaces/productInterface";
import { getProducts } from "@blueprint/frontend/services/product/productService";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { AxiosError } from "axios";

export default function ProductPageView() {
  // states
  const [isLoading, setLoading] = useState(false);
  const [products, setProducts] = useState<IProduct[]>([]);

  // fetch data
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await getProducts();

      const responseList = response?.data?.data?.products;

      if (response?.status === 200) {
        setProducts(responseList);
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    fetchData();
  }, [fetchData]);
  return (
    <section>
      <div className="grid gap-4 grid-cols-3">
        {products?.map((product) => (
          <ProductItem key={product?._id} {...product} />
        ))}
      </div>
    </section>
  );
}
