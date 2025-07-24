import PrivateRoute from "@/components/portal/private-route/private-route";
import AddOrEditInvoice from "@components/portal/pages/dashboard/invoices/add-or-edit-invoice";

export default function AddInvoicePage() {
  return (
    <PrivateRoute allowedRoles={[1, 2, 6]}>
      <AddOrEditInvoice />
    </PrivateRoute>
  );
}
