import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";

/**
 * Dashboard component for rendering the main dashboard view.
 *
 * @returns {JSX.Element} The rendered Dashboard component with a protected route.
 */
const Dashboard = () => {
  return (
    <PrivateRoute allowedRoles={[3] /* User role can access this route */}>
      <AdminLayout>
        <Breadcrumbs breadcrumbs={[{ href: "", text: "Übersicht" }]} />
        {/* Container for the dashboard title */}
        <div className="flex justify-between items-center xs:mb-4 sm:mb-7">
          {/* Title of the dashboard */}
          <p className={`font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts`}>Übersicht</p>
        </div>
      </AdminLayout>
    </PrivateRoute>
  );
};

export default Dashboard;
