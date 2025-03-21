"use client";

import React from "react";
import Error from "@blueprint/frontend/components/error/error";
import { Layout } from "components/layout/layout";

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

