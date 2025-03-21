"use client";

import Table from "@blueprint/frontend/components/table/table";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { TableColumn } from "@blueprint/shared/interfaces/generalInterface";
import { AxiosError } from "axios";
import PrimaryDropdownSelect from "@blueprint/frontend/components/filterButton/filterButton";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import { AuthContext } from "@blueprint/frontend/context/auth.context";
import { useRouter } from "next/navigation";
import { useContext } from "react";
import { updateCouponService } from "@blueprint/frontend/services/coupon/couponService";
import { ICoupon } from "@blueprint/shared/interfaces/couponInterface";

const CouponTableList = ({
  coupons,
  fetchData,
}: {
  coupons: ICoupon[];
  fetchData: () => void;
}) => {
  const router = useRouter();

  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: null, roleData: null }, // Initialize roleData with null
  };

  const handleCouponStatus = async (couponId: string, status: string) => {
    try {
      const response = await updateCouponService(couponId, {
        status: status === "true",
      });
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
            router.push(`/app/coupons/${item?._id}`);
          }}
        >
          {item.name}
        </div>
      ),
    },
    {
      header: "Code",
      key: "code",
      thClassName: "!px-2",
      tdClassName: "!px-2",
      render: (item) => (
        <div
          className="cursor-pointer"
          onClick={() => {
            router.push(`/app/coupons/${item?._id}`);
          }}
        >
          {item.code}
        </div>
      ),
    },
    {
      header: "Product",
      key: "product",
      sortable: false,
      sortOrder: "ascending",
      thClassName: "!px-2",
      tdClassName: "!px-2",
      render: (item) => (
        <div
          className="cursor-pointer"
          onClick={() => {
            router.push(`/app/coupons/${item?._id}`);
          }}
        >
          {item?.product?.name || "N/A"}
        </div>
      ),
    },
    {
      header: "Users",
      key: "users",
      thClassName: "!px-2",
      tdClassName: "!px-2",
      render: (item) => (
        <div
          className="cursor-pointer"
          onClick={() => {
            router.push(`/app/coupons/${item?._id}`);
          }}
        >
          {item?.user?.email || "N/A"}
        </div>
      ),
    },
    {
      header: "Discount %",
      key: "discount",
      sortable: true,
      sortOrder: "ascending",
      thClassName: "!px-2",
      tdClassName: "!px-2",
      render: (item) => (
        <div
          className="cursor-pointer"
          onClick={() => {
            router.push(`/app/coupons/${item?._id}`);
          }}
        >
          {item.discount}
        </div>
      ),
    },
    {
      header: "Status",
      key: "status",
      thClassName: "!px-2",
      tdClassName: "!px-2",
      render: (item) => (
        <PrimaryDropdownSelect
          label="Status"
          value={item?.status ? "Active" : "Inactive"}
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
            handleCouponStatus(item?._id, e.target.value);
          }}
          options={[
            { label: "Active", value: "true" },
            { label: "Inactive", value: "false" },
          ]}
        />
      ),
    },
    {
      header: "",
      thClassName: "!px-2",
      tdClassName: "!px-2 align-middle",
      actionButtons: {
        edit: {
          display: AuthState?.roleData?.roleType !== 3,
          onClick: (item) => router.push(`/app/coupons/edit/${item?._id}`),
        },
      },
    },
  ];
  return (
    <div className="mt-8 w-[92vw] md:w-full overflow-x-auto">
      <Table columns={columns} data={coupons} />
    </div>
  );
};

export default CouponTableList;
