import PrivateRoute from "@/components/portal/private-route/private-route";

export default function InvoiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PrivateRoute>{children}</PrivateRoute>;
}
