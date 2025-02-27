"use client";

import React from "react";
import { Layout } from "@blueprint/frontend/components/layout/layout";
import Error from "@blueprint/frontend/components/error/error";

/**
 * Custom error page for handling global errors
 *
 * @returns {JSX.Element} The rendered error page
 */
const GlobalErrorPage: React.FC = () => {
    return (
        <Layout>
            <Error />
        </Layout>
    );
};

export default GlobalErrorPage;

