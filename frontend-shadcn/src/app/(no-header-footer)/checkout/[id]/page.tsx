import PrivateRoute from "@/components/portal/private-route/private-route";
import Checkout from "@/components/web/pages/checkout";

export default function CheckoutPage() {
  return (
    <PrivateRoute>
      <Checkout />
    </PrivateRoute>
  );
}
