
import Breadcrumbs from "components/breadCrumbs/breadCrumbs"
import { AdminLayout } from "components/layout/layout"
import PrivateRoute from "components/privateRoute/privateRoute"
import Notice from "@blueprint/frontend/components/notice/notice"
import TerminplanungMenus from "../menus";
import ServicesList from "views/scheduling/services/list";
import H2 from "@blueprint/frontend/components/h2/h2";

const TerminangeBotList = () => {
    return (
        <PrivateRoute allowedRoles={[1, 2, 3] /* Admin, super admin and User role can access this route */}>
            <AdminLayout>
                <Breadcrumbs breadcrumbs={[{ href: "/app/scheduling/kalendar", text: "Terminplanung" }, { href: "", text: "Terminangebote" }]} />

                <TerminplanungMenus />

                <div className="flex justify-between items-center xs:mb-4 sm:mb-7 mt-4">
                    <H2 text="Terminangebote" className="xs:!text-xl sm:!text-C28 !text-color0E0E0E" />
                </div>

                <div className="mb-6">
                    <Notice description="Die hier erstellten Terminangebote werden in Ihrer Terminplanung mit Zeiteinheiten ausgewiesen." />
                </div>

                <ServicesList />
            </AdminLayout>
        </PrivateRoute>
    )
}

export default TerminangeBotList