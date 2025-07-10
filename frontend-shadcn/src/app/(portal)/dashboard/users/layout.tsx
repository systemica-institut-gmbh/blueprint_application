import PrivateRoute from "@/components/portal/private-route/private-route";

export default function RefundLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PrivateRoute allowedRoles={[1, 2, 5, 6]}>{children}</PrivateRoute>;
}
