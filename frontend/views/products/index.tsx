"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AxiosError } from "axios";
import ProductItem from "./item";
import { IProduct } from "@blueprint/shared/interfaces/product/productInterface";
import { getProducts } from "@blueprint/frontend/services/product/productService";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";

export default function ProductPageView() {
  const router = useRouter();
  // states
  const [products, setProducts] = useState<IProduct[]>([]);

  // fetch data
  const fetchData = useCallback(async () => {
    try {
      const response = await getProducts();

      const responseList = response?.data?.data?.products;

      if (response?.status === 200) {
        setProducts(responseList);
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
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
