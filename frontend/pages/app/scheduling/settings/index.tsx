import { useContext, useEffect } from "react";
import { CMSState } from "@shared/interfaces/contextInterface";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";
import { CMSContext } from "context/cms.context";
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm";
import TerminplanungMenus from "../menus";
import SettingsForm from "views/scheduling/settings";

/**
 * Terminplanung settings component for rendering the main Terminplanung settings view.
 *
 * @returns {JSX.Element} The rendered Terminplanung settings component with a protected route.
 */
const TerminplanungSettings = () => {
    const { dispatch: CMSDispatch } = useContext(CMSContext) || {
        state: {} as CMSState,
        dispatch: () => { },
    };

    useEffect(() => {
        CMSDispatch({
            type: "IS_PAGE_SET_OR_KIT",
            payload: { isPageSetOrKit: true },
        });
    }, []);

    const handleSubmit = (data: any) => {
        console.log(data);
    };

    return (
        <PrivateRoute allowedRoles={[1, 2, 3] /* Admin, super admin and User role can access this route */}>
            <AdminLayout>
                <Breadcrumbs breadcrumbs={[{ href: "", text: "Terminplanung" }]} />

                <TerminplanungMenus />

                <HookFormProvider onSubmit={handleSubmit}>
                    <SettingsForm />
                </HookFormProvider>
            </AdminLayout>
        </PrivateRoute>
    );
};

export default TerminplanungSettings;