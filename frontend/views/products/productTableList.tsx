"use client";

import { useContext } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AxiosError } from "axios";
import PrimaryDropdownSelect from "@blueprint/frontend/components/filterButton/filterButton";
import { EditIcon } from "@blueprint/frontend/components/icons/icons";
import Table from "@blueprint/frontend/components/table/table";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { updateProductStatus } from "@blueprint/frontend/services/product/productService";
import { TableColumn } from "@blueprint/shared/interfaces/generalInterface";
import { IProduct } from "@blueprint/shared/interfaces/productInterface";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import { AuthContext } from "context/auth.context";

const ProductTableList = ({
  products,
  fetchData,
}: {
  products: IProduct[];
  fetchData: () => void;
}) => {
  const router = useRouter();

  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: null, roleData: null }, // Initialize roleData with null
  };

  const handleProductStatus = async (productId: string, isPublic: string) => {
    try {
      const response = await updateProductStatus(productId, isPublic);
      if (response?.status === 200) {
        fetchData();
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    }
  };

  const columns: TableColumn[] = [
    {
      header: "Name",
      key: "name",
      sortable: true,
      sortOrder: "ascending",
      thClassName: "!px-2",
      tdClassName: "!px-2",
      render: (item) => (
        <div
          className="cursor-pointer"
          onClick={() => {
            router.push(`/app/products/${item?._id}`);
          }}
        >
          {item.name}
        </div>
      ),
    },
    {
      header: "Description",
      key: "description",
      thClassName: "!px-2",
      tdClassName: "!px-2",
      render: (item) => (
        <div
          className="cursor-pointer"
          onClick={() => {
            router.push(`/app/products/${item?._id}`);
          }}
        >
          {item.description}
        </div>
      ),
    },
    {
      header: "Price",
      key: "price",
      sortable: true,
      sortOrder: "ascending",
      thClassName: "!px-2",
      tdClassName: "!px-2",
      render: (item) => (
        <div
          className="cursor-pointer"
          onClick={() => {
            router.push(`/app/products/${item?._id}`);
          }}
        >
          {item.price}
        </div>
      ),
    },
    {
      header: "Vat",
      key: "vat",
      sortable: true,
      sortOrder: "ascending",
      thClassName: "!px-2",
      tdClassName: "!px-2",
      render: (item) => (
        <div
          className="cursor-pointer"
          onClick={() => {
            router.push(`/app/products/${item?._id}`);
          }}
        >
          {item.vat}
        </div>
      ),
    },
    {
      header: "Discount",
      key: "discount",
      sortable: true,
      sortOrder: "ascending",
      thClassName: "!px-2",
      tdClassName: "!px-2",
      render: (item) => (
        <div
          className="cursor-pointer"
          onClick={() => {
            router.push(`/app/products/${item?._id}`);
          }}
        >
          {item.discount}
        </div>
      ),
    },
    {
      header: "Status",
      key: "isPublic",
      thClassName: "!px-2",
      tdClassName: "!px-2",
      render: (item) =>
        AuthState?.roleData?.roleType === 3 ? (
          <div
            className="cursor-pointer capitalize"
            onClick={() => {
              router.push(`/app/products/${item?._id}`);
            }}
          >
            {item.status?.replace(/_/g, " ")}
          </div>
        ) : (
          <PrimaryDropdownSelect
            label="Status"
            value={item?.isPublic ? "Public" : "Private"}
            bgColor={themeColors.SecondaryBtnColor}
            textColor={themeColors.color0E0E0E}
            filterButtonDesignProps={{
              paddingLeft: "12px !important",
              paddingRight: "28px !important",
              paddingVertical: "5.5px",
              fontSize: "14px",
              iconColor: themeColors.color0E0E0E,
              svgMarginRight: "0px",
            }}
            onChange={(e) => {
              handleProductStatus(item?._id, e.target.value);
            }}
            options={[
              { label: "Public", value: "true" },
              { label: "Private", value: "false" },
            ]}
          />
        ),
    },

    {
      header: "",
      thClassName: "!px-2",
      tdClassName: "!px-2 align-middle",
      render: (item) => (
        <Link href={`/app/products/edit/${item?._id}`}>
          <EditIcon color={themeColors.color0E0E0E} width="20" height="20" />
        </Link>
      ),
    },
  ];
  return (
    <div className="mt-8 w-[92vw] md:w-full overflow-x-auto">
      <Table columns={columns} data={products} />
    </div>
  );
};

export default ProductTableList;
