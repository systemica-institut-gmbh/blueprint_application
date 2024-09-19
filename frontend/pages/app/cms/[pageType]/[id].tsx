import { PageJsonItem } from "@shared/interfaces/cmsInterface";
import { Layout } from "components/layout/layout";
import PageView from "views/cms/pageView";
import Error from "@blueprint/frontend/components/error/error";

/**
 * Index page component that handles page rendering based on CMS data.
 *
 * @returns {JSX.Element} The rendered component.
 */
const Index = ({ pageJson, isPageExist }: { pageJson: PageJsonItem[] | null; isPageExist: boolean | null | undefined }) => {
  return (
    <Layout>
      {isPageExist === null && <Error />}
      {isPageExist && <PageView pageJson={pageJson} />}
    </Layout>
  );
};

export default Index;
