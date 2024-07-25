import Error from "@blueprint/frontend/components/error/error";
import { Layout } from "components/layout/layout";
import React from "react";

/**
 * Page component that uses the Layout component and renders the Error component.
 *
 * @returns {JSX.Element} The rendered page with Layout and Error components.
 */
const Page: React.FC = () => {
  return (
    <Layout>
      <Error />
    </Layout>
  );
};

export default Page;
