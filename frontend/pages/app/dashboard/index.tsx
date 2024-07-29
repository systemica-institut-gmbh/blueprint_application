import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";

const Dashboard = () => {
  return (
    <PrivateRoute allowedRoles={[3] /* User can access */}>
      <AdminLayout>
        <div className="flex justify-between items-center xs:mb-4 sm:mb-7">
          <p className={`font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts`}>Übersicht</p>
        </div>
      </AdminLayout>
    </PrivateRoute>
  );
};
export default Dashboard;
