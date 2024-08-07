import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { AxiosError } from "axios";
import { KitItem, PageJsonItem, PageSettingValues } from "@shared/interfaces/cmsInterface";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { Layout } from "components/layout/layout";
import Head from "next/head";
import Error from "@blueprint/frontend/components/error/error";
import LinkBox from "components/linkBox/linkBox";
import MultiContactBox from "components/multiContactBox/multiContactbox";
import BannerBox from "components/bannerBox/bannerBox";
import Contact from "components/contact/contact";
import LinkTag from "components/linkTag/linkTag";
import DownloadBox from "components/downloadBox/downloadBox";
import CredentialBox from "components/credentialBox/credentialBox";
import ContactBox from "components/contactBox/contactBox";
import Picture from "components/picture/picture";
import List from "components/list/list";
import Spacer from "components/spacer/spacer";
import Widget from "components/widget/widget";
import H1 from "@blueprint/frontend/components/h1/h1";
import H2 from "@blueprint/frontend/components/h2/h2";
import H3 from "@blueprint/frontend/components/h3/h3";
import H4 from "@blueprint/frontend/components/h4/h4";
import { getByUrlTxtService } from "services/cms/cmsService";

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
  const [h1Val, setH1Val] = useState("");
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

          if (responseData && responseData?.h1) {
            setH1Val(responseData?.h1);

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

  /**
   * Renders a gap component based on the provided class name.
   *
   * @param {string} [className] - Optional class name for the gap component.
   * @returns {JSX.Element | undefined} The rendered gap component or undefined.
   */
  const gapComponent = (className?: string) => {
    if (className) {
      return <div className={className}></div>;
    }
    return;
  };

  const isEdit = false;

  return (
    <Layout>
      <Head>
        {pageSettings?.metaTitle && <title>{pageSettings?.metaTitle}</title>}
        {pageSettings?.metaTitle && <meta name="title" content={pageSettings?.metaTitle}></meta>}
        {pageSettings?.metaDesc && <meta name="description" content={pageSettings?.metaDesc} />}
        {pageSettings?.metaKeywords && <meta name="keywords" content={pageSettings?.metaKeywords.join(", ")} />}
        {pageSettings?.structuredData && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: pageSettings.structuredData,
            }}
          />
        )}
        {pageSettings?.indexPage && <link rel="canonical" href={window.location.href} />}
        {pageSettings?.metaTitle && <meta property="og:title" content={pageSettings?.metaTitle}></meta>}
        {pageSettings?.metaDesc && <meta property="og:description" content={pageSettings?.metaDesc} />}
        {metaPicture && <meta property="og:image" content={metaPicture} />}
        {pageSettings?.metaTitle && <meta name="twitter:title" content={pageSettings?.metaTitle}></meta>}
        {pageSettings?.metaDesc && <meta name="twitter:description" content={pageSettings?.metaDesc} />}
        {metaPicture && <meta name="twitter:image" content={metaPicture} />}
      </Head>

      {isPageExist === null && <Error />}
      {isPageExist && (
        <>
          {pageJson &&
            pageJson?.length > 0 &&
            pageJson?.map((item, index) => {
              const nextComp = pageJson[index + 1]?.component;
              return (
                <div key={index}>
                  {item?.component === "H1" && <H1 text={item?.componentObj?.title || ""} className="xs:w-full sm:w-full md:w-full lg:w-1/3 xl:w-1/4" />}
                  {item?.component === "H2" && <H2 text={item?.componentObj?.title || ""} className="sm:w-1/2" />}
                  {item?.component === "H3" && <H3 text={item?.componentObj?.title || ""} className="sm:w-1/2" />}
                  {item?.component === "H4" && <H4 text={item?.componentObj?.title || ""} className="sm:w-1/2" />}
                  {item?.component === "bodyText" && (
                    <H4 text={item?.componentObj?.title || ""} className="sm:w-1/2 text-color707070 font-normal leading-normal" />
                  )}
                  {item?.component === "linkBox" && <LinkBox item={item} index={index} isEdit={isEdit} />}
                  {item?.component === "multiContactBox" && <MultiContactBox item={item} index={index} isEdit={isEdit} />}
                  {item?.component === "bannerBox" && <BannerBox item={item} index={index} isEdit={isEdit} />}
                  {item?.component === "contactForm" && <Contact isEdit={isEdit} />}
                  {item?.component === "link" && <LinkTag item={item} index={index} isEdit={isEdit} />}
                  {item?.component === "downloadBox" && <DownloadBox item={item} index={index} isEdit={isEdit} />}
                  {item?.component === "credentialBox" && <CredentialBox item={item} index={index} isEdit={isEdit} />}
                  {item?.component === "contactBox" && <ContactBox item={item} index={index} isEdit={isEdit} />}
                  {item?.component === "picture" && <Picture item={item} index={index} isEdit={isEdit} />}
                  {item?.component === "list" && <List item={item} index={index} isEdit={isEdit} />}
                  {item?.component === "spacer" && <Spacer item={item} index={index} isEdit={isEdit} />}
                  {item?.component === "widget" && <Widget item={item} index={index} isEdit={isEdit} />}

                  {nextComp !== "spacer" &&
                    gapComponent(
                      item?.component === "H1" ||
                        item?.component === "H2" ||
                        item?.component === "bodyText" ||
                        item?.component === "link" ||
                        item?.component === "list"
                        ? "h-6"
                        : item?.component === "H3" ||
                          item?.component === "contactBox" ||
                          item?.component === "contactForm" ||
                          item?.component === "downloadBox" ||
                          item?.component === "linkBox" ||
                          item?.component === "picture"
                        ? "h-10"
                        : item?.component === "H4"
                        ? "h-4"
                        : "h-4" // default added
                    )}
                </div>
              );
            })}
        </>
      )}
    </Layout>
  );
};

export default Index;
