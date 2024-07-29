import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { AxiosError } from "axios";
import { KitItem, PageJsonItem, PageSettingValues } from "@main/shared/interfaces/cmsInterface";
import { errorResponseApiHandler } from "utils/errorResponseApiHandler";
import { Layout } from "components/layout/layout";
import Head from "next/head";
import Error from "@blueprint/frontend/components/error/error";
import LinkBox from "components/cms/linkBox/linkBox";
import MultiContactBox from "components/cms/multiContactBox/multiContactbox";
import BannerBox from "components/cms/bannerBox/bannerBox";
import Contact from "components/cms/contact/contact";
import LinkTag from "components/cms/linkTag/linkTag";
import DownloadBox from "components/cms/downloadBox/downloadBox";
import CredentialBox from "components/cms/credentialBox/credentialBox";
import ContactBox from "components/cms/contactBox/contactBox";
import Picture from "components/cms/picture/picture";
import List from "components/cms/list/list";
import Spacer from "components/cms/spacer/spacer";
import Widget from "components/cms/widget/widget";
import axiosInstance from "utils/axiosInstance";
import H1 from "@blueprint/frontend/components/h1/h1";
import H2 from "@blueprint/frontend/components/h2/h2";
import H3 from "@blueprint/frontend/components/h3/h3";
import H4 from "@blueprint/frontend/components/h4/h4";

const Index = () => {
  const router = useRouter();
  const { pageType, id } = router.query;
  const [pageJson, setPageJson] = useState<PageJsonItem[] | null>(null);
  const [pageSettings, setPageSettings] = useState<PageSettingValues | null>(null);
  const [h1Val, setH1Val] = useState("");
  const [isPageExist, setIsPageExist] = useState<boolean | null | undefined>(false);
  const [metaPicture, setMetaPicture] = useState<string>("");

  useEffect(() => {
    const validPageTypes = ["blog", "help", "n"];

    if (validPageTypes.includes(pageType as string) && id) {
      const fetchData = async () => {
        try {
          const response = await axiosInstance.post(`/cms/getByUrlTxt`, {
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

  const gapComponent = (className?: string) => {
    if (className) {
      return <div className={className}></div>;
    }
    return;
  };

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
          <H1 text={h1Val || ""} className="sm:w-1/2" />
          {gapComponent("h-6")}
          {pageJson &&
            pageJson?.length > 0 &&
            pageJson?.map((item, index) => {
              const nextComp = pageJson[index + 1]?.component;
              return (
                <div key={index}>
                  {item?.component === "H2" && <H2 text={item?.componentObj?.title || ""} className="sm:w-1/2" />}

                  {item?.component === "H3" && <H3 text={item?.componentObj?.title || ""} className="sm:w-1/2" />}

                  {item?.component === "H4" && <H4 text={item?.componentObj?.title || ""} className="sm:w-1/2" />}

                  {item?.component === "bodyText" && (
                    <H4 text={item?.componentObj?.title || ""} className="sm:w-1/2 text-color707070 font-normal leading-normal" />
                  )}

                  {item?.component === "linkBox" && <LinkBox item={item} index={index} isEdit={false} />}

                  {item?.component === "multiContactBox" && <MultiContactBox item={item} index={index} isEdit={false} />}

                  {item?.component === "bannerBox" && <BannerBox item={item} index={index} isEdit={false} />}

                  {item?.component === "contactForm" && <Contact isEdit={false} />}

                  {item?.component === "link" && <LinkTag item={item} index={index} isEdit={false} />}

                  {item?.component === "downloadBox" && <DownloadBox item={item} index={index} isEdit={false} />}

                  {item?.component === "credentialBox" && <CredentialBox item={item} index={index} isEdit={false} />}

                  {item?.component === "contactBox" && <ContactBox item={item} index={index} isEdit={false} />}

                  {item?.component === "picture" && <Picture item={item} index={index} isEdit={false} />}

                  {item?.component === "list" && <List item={item} index={index} isEdit={false} />}

                  {item?.component === "spacer" && <Spacer item={item} index={index} isEdit={false} />}

                  {item?.component === "widget" && <Widget item={item} index={index} isEdit={false} />}

                  {nextComp !== "spacer" &&
                    gapComponent(
                      item?.component === "H2" || item?.component === "bodyText" || item?.component === "link" || item?.component === "list"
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
