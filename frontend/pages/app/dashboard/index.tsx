import { CMSState } from "@shared/interfaces/contextInterface";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";
import { AuthContext } from "context/auth.context";
import { CMSContext } from "context/cms.context";
import { useContext, useEffect } from "react";

/**
 * Dashboard component for rendering the main dashboard view.
 *
 * @returns {JSX.Element} The rendered Dashboard component with a protected route.
 */
const Dashboard = () => {
  const { state: AuthState } = useContext(AuthContext) || {
    state: { userData: null },
  };

  const { dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {} as CMSState,
    dispatch: () => {},
  };

  useEffect(() => {
    CMSDispatch({
      type: "IS_PAGE_SET_OR_KIT",
      payload: { isPageSetOrKit: true },
    });
  }, []);

  return (
    <PrivateRoute allowedRoles={[1, 2, 3] /* Admin, super admin and User role can access this route */}>
      <AdminLayout>
        <Breadcrumbs breadcrumbs={[{ href: "", text: "Übersicht" }]} />
        {/* Container for the dashboard title */}
        <div className="flex justify-between items-center xs:mb-4 sm:mb-7">
          {AuthState?.userData?.vorname && AuthState?.userData?.nachname && (
            <p className={`font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts`}>
              Hallo {AuthState?.userData?.titel} {AuthState?.userData?.vorname} {AuthState?.userData?.nachname}
            </p>
          )}
        </div>
      </AdminLayout>
    </PrivateRoute>
  );
};

export default Dashboard;
