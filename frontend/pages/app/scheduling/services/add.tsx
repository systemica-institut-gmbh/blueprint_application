import Breadcrumbs from "components/breadCrumbs/breadCrumbs"
import { AdminLayout } from "components/layout/layout"
import PrivateRoute from "components/privateRoute/privateRoute"
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm"
import ServicesAddForm from "views/scheduling/services/add"

const ServicesAdd = () => {
    const handleSubmit = (data: any) => {
        console.log(data);
    };

    return (
        <PrivateRoute allowedRoles={[1, 2, 3] /* Admin, super admin and User role can access this route */}>
            <AdminLayout>
                <Breadcrumbs breadcrumbs={[{ href: "/app/scheduling/kalendar", text: "Terminplanung" }, { href: "", text: "Terminangebote" }]} />

                <HookFormProvider onSubmit={handleSubmit}>
                    <ServicesAddForm />
                </HookFormProvider>
            </AdminLayout>
        </PrivateRoute>
    )
}

export default ServicesAdd