"use client";

import { useRouter } from "next/navigation";
import { useContext } from "react";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import { AuthContext } from "context/auth.context";

const Item = ({ ...invoice }: any) => {
  const router = useRouter();

  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: null, roleData: null }, // Initialize roleData with null
  };

  return (
    <>
      <TableRow
        sx={{ "& > *": { borderBottom: "unset" }, cursor: "pointer" }}
        onClick={() => router.push(`/admin/invoices/${invoice?._id}`)}
      >
        <TableCell className="border-b-0">
          {invoice?.user?.fullName
            ? invoice?.user?.fullName
            : invoice?.user?.email}
        </TableCell>
        <TableCell className="border-b-0" align="right">
          {new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "EUR",
          }).format(invoice?.totalAmount)}
        </TableCell>
        <TableCell className="border-b-0" align="right">
          {new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "EUR",
          }).format(invoice?.paidAmount)}
        </TableCell>
        <TableCell className="border-b-0" align="right">
          {new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "EUR",
          }).format(invoice?.dueAmount)}
        </TableCell>
        <TableCell className="border-b-0" align="right">
          {invoice?.status}
        </TableCell>
        <TableCell className="border-b-0" align="right">
          {invoice?.paymentStatus}
        </TableCell>
      </TableRow>
    </>
  );
};

export default Item;
