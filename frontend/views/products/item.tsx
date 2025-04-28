"use client";

import Link from "next/link";
import H3 from "@blueprint/frontend/components/h3/h3";
import { IProduct } from "@blueprint/shared/interfaces/product/productInterface";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";

export default function ProductItem({ ...product }: IProduct) {
  return (
    <Link
      href={`/checkout/${product?._id}`}
      className="p-4 rounded border relative"
      style={{ borderColor: themeColors.colorD6D8DC }}
    >
      {!!product?.discount && (
        <span className="absolute top-0 right-0 rounded-tr bg-colorD91A32 text-white text-xs px-2 py-1 z-10">
          {product?.discount}% OFF
        </span>
      )}
      <H3 text={product?.name} />
      <p className="my-4">{product?.description}</p>
      <span>
        <span className="text-lg font-medium">
          {product?.price - (product?.price * (product?.discount || 0)) / 100} $
        </span>
        {!!product?.discount && (
          <span className="line-through ml-2 text-color707070">
            {product?.price} $
          </span>
        )}
      </span>
    </Link>
  );
}
