import { GetServerSideProps } from "next";
import { getByUrlTxtService } from "services/cms/cmsService";
import PageView from "views/cms/pageView";
import { Layout } from "components/layout/layout";
import { KitItem, PageJsonItem, PageSettingValues } from "@shared/interfaces/cmsInterface";

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { pageType, id } = context.query;

  if (["blog", "help", "n"].includes(pageType as string) && id) {
    try {
      const response = await getByUrlTxtService({ urlTxt: id });

      const responseData = response?.data?.data;
      if (responseData && responseData?.page) {
        let kit: Array<{
          component: string;
          title: string;
          componentArr: any;
        }> = [];

        if (Array.isArray(responseData?.kit)) {
          kit = responseData.kit.map(({ componentName, componentArr, componentObj }: KitItem) => ({
            component: componentName,
            componentArr: componentArr ? JSON.parse(componentArr) : null,
            componentObj: componentObj ? JSON.parse(componentObj) : null,
          }));
        }

        const metaPicture = responseData?.picture ? "data" + responseData?.picture.split(":data")[1] : "";
        const canonicalUrl = responseData?.indexPage ? `https://${context.req.headers.host}/${context.query.pageType}/${context.query.id}` : "";

        delete responseData?.kit;
        delete responseData?._id;

        return {
          props: {
            pageSettings: responseData,
            pageJson: kit,
            isPageExist: true,
            metaPicture,
            canonicalUrl,
          },
        };
      } else {
        return {
          props: {
            pageSettings: null,
            pageJson: null,
            isPageExist: false,
            metaPicture: "",
            canonicalUrl: "",
          },
        };
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      return {
        props: {
          pageSettings: null,
          pageJson: null,
          isPageExist: false,
          metaPicture: "",
          canonicalUrl: "",
        },
      };
    }
  }

  return {
    props: {
      pageSettings: null,
      pageJson: null,
      isPageExist: false,
      metaPicture: "",
      canonicalUrl: "",
    },
  };
};

const Page = ({
  pageSettings,
  pageJson,
  isPageExist,
  metaPicture,
  canonicalUrl,
}: {
  pageSettings: PageSettingValues | null;
  pageJson: PageJsonItem[] | null;
  isPageExist: boolean | null | undefined;
  metaPicture?: string;
  canonicalUrl?: string;
}) => {
  return (
    <Layout>
      <PageView pageSettings={pageSettings} pageJson={pageJson} isPageExist={isPageExist} metaPicture={metaPicture} canonicalUrl={canonicalUrl} />
    </Layout>
  );
};

export default Page;
