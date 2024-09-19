import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { AxiosError } from "axios";
import { KitItem, PageJsonItem, PageSettingValues } from "@shared/interfaces/cmsInterface";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { Layout } from "components/layout/layout";
import { getByUrlTxtService } from "services/cms/cmsService";
import PageView from "views/cms/pageView";

/**
 * Index page component that handles page rendering based on CMS data.
 *
 * @returns {JSX.Element} The rendered component.
 */
const Index = () => {
  const router = useRouter();
  const { pageType, id } = router.query;

  // State variables
  const [pageJson, setPageJson] = useState<PageJsonItem[] | null>(null);
  const [pageSettings, setPageSettings] = useState<PageSettingValues | null>(null);
  const [isPageExist, setIsPageExist] = useState<boolean | null | undefined>(false);
  const [metaPicture, setMetaPicture] = useState<string>("");

  /**
   * Effect hook to fetch data when the pageType or id changes.
   */
  useEffect(() => {
    const validPageTypes = ["blog", "help", "n"];

    if (validPageTypes.includes(pageType as string) && id) {
      const fetchData = async () => {
        try {
          const response = await getByUrlTxtService({
            urlTxt: id,
          });
          const responseData = response?.data?.data;

          if (responseData && responseData?.page) {
            let kit: Array<{
              component: string;
              title: string;
              componentArr: any;
            }> = [];

            if (Array.isArray(responseData?.kit)) {
              kit = responseData.kit.map(({ componentName, componentArr, componentObj }: KitItem) => {
                return {
                  component: componentName,
                  componentArr: componentArr ? JSON.parse(componentArr) : null,
                  componentObj: componentObj ? JSON.parse(componentObj) : null,
                };
              });
            }

            if (responseData?.picture) {
              const [_, base64String] = responseData?.picture?.split(":data");
              if (base64String) {
                setMetaPicture("data" + base64String);
              }
            }

            delete responseData?.kit;
            delete responseData?._id;
            setPageJson(kit);
            setPageSettings(responseData);
            setIsPageExist(true);
          } else {
            setIsPageExist(null);
          }
        } catch (error) {
          setIsPageExist(null);
          errorResponseApiHandler(error as AxiosError, router);
        }
      };

      fetchData();
    }
  }, [id, pageType, router]);

  return (
    <Layout>
      <PageView pageSettings={pageSettings} pageJson={pageJson} isPageExist={isPageExist} metaPicture={metaPicture} />
    </Layout>
  );
};

export default Index;
