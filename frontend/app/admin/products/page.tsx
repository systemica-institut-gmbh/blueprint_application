"use client";

import PrivateRoute from "components/privateRoute/privateRoute";
import { AdminLayout } from "components/layout/layout";
import ProductList from "views/products/list";

function Products() {
    return (
        <PrivateRoute
            allowedRoles={
                [1, 2, 3] /* Admin, super admin and User role can access this route */
            }
        >
            <AdminLayout>
                <ProductList />
            </AdminLayout>
        </PrivateRoute>
    );
}

export default Products;
