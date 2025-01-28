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
import { Layout } from "components/layout/layout";
import {
  KitItem,
  PageJsonItem,
  PageSettingValues,
} from "@shared/interfaces/cmsInterface";
import { GetServerSideProps } from "next";
import { getPageDataByUrlTxtService } from "services/cms/cmsService";
 

interface PageViewProps {
  pageJson: PageJsonItem[] | null;
  pageSettings: PageSettingValues | null;
  metaPicture: string;
}

const PageView: React.FC<PageViewProps> = ({
  pageJson,
  pageSettings,
  metaPicture,
}) => {
  if (!pageSettings || Object.keys(pageSettings).length === 0) {
    return (
      <Layout>
        <Error />
      </Layout>
    );
  }

  const gapComponent = (className?: string) => {
    if (className) {
      return <div className={className}></div>;
    }
    return;
  };

  return (
    <Layout>
      <Head>
        <title>{`${process?.env?.NEXT_PUBLIC_APP_NAME} ${pageSettings?.page ? ` - ${pageSettings?.page}` : ""}`}</title>
        {pageSettings?.metaTitle && (
          <meta
            name="title"
            content={
              pageSettings?.metaTitle || process.env.NEXT_PUBLIC_APP_NAME
            }
            key="meta-title"
          />
        )}
        {pageSettings?.metaDesc && (
          <meta
            name="description"
            content={pageSettings?.metaDesc}
            key="meta-desc"
          />
        )}
        {pageSettings?.metaKeywords && (
          <meta
            name="keywords"
            content={pageSettings?.metaKeywords.join(", ")}
            key="meta-keywords"
          />
        )}
        {pageSettings?.structuredData && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: pageSettings.structuredData }}
            key="structured-data"
          />
        )}
        {pageSettings?.indexPage && (
          <link
            rel="canonical"
            href={typeof window !== "undefined" ? window.location.href : ""}
            key="canonical"
          />
        )}
        {pageSettings?.metaTitle && (
          <meta
            property="og:title"
            content={
              pageSettings?.metaTitle || process.env.NEXT_PUBLIC_APP_NAME
            }
            key="og-title"
          />
        )}
        {pageSettings?.metaDesc && (
          <meta
            property="og:description"
            content={pageSettings?.metaDesc}
            key="og-desc"
          />
        )}
        {metaPicture && (
          <meta
            property="og:image"
            content={
              typeof window !== "undefined"
                ? `${window.location.origin}${metaPicture}`
                : metaPicture
            }
            key="og-image"
          />
        )}
        {pageSettings?.metaTitle && (
          <meta
            name="twitter:title"
            content={
              pageSettings?.metaTitle || process.env.NEXT_PUBLIC_APP_NAME
            }
            key="twitter-title"
          />
        )}
        {pageSettings?.metaDesc && (
          <meta
            name="twitter:description"
            content={pageSettings?.metaDesc}
            key="twitter-desc"
          />
        )}
        {metaPicture && (
          <meta
            name="twitter:image"
            content={
              typeof window !== "undefined"
                ? `${window.location.origin}${metaPicture}`
                : metaPicture
            }
            key="twitter-image"
          />
        )}
      </Head>

      <>
        {pageJson &&
          pageJson.map((item, index) => {
            const nextComp = pageJson[index + 1]?.component;
            return (
              <div
                key={index}
                className="transition-opacity duration-500 opacity-0 animate-fade-in"
              >
                {item?.component === "H1" && (
                  <H1
                    text={item?.componentObj?.title || ""}
                    className="xs:w-full sm:w-full md:w-full lg:w-1/3 xl:w-1/4"
                  />
                )}
                {item?.component === "H2" && (
                  <H2
                    text={item?.componentObj?.title || ""}
                    className="sm:w-1/2"
                  />
                )}
                {item?.component === "H3" && (
                  <H3
                    text={item?.componentObj?.title || ""}
                    className="sm:w-1/2"
                  />
                )}
                {item?.component === "H4" && (
                  <H4
                    text={item?.componentObj?.title || ""}
                    className="sm:w-1/2"
                  />
                )}
                {item?.component === "bodyText" && (
                  <H4
                    text={item?.componentObj?.title || ""}
                    className="sm:w-1/2 text-color707070 font-normal leading-normal"
                  />
                )}
                {item?.component === "linkBox" && (
                  <LinkBox item={item} index={index} isEdit={false} />
                )}
                {item?.component === "multiContactBox" && (
                  <MultiContactBox item={item} index={index} isEdit={false} />
                )}
                {item?.component === "bannerBox" && (
                  <BannerBox item={item} index={index} isEdit={false} />
                )}
                {item?.component === "contactForm" && (
                  <Contact item={item} index={index} isEdit={false} />
                )}
                {item?.component === "link" && (
                  <LinkTag item={item} index={index} isEdit={false} />
                )}
                {item?.component === "downloadBox" && (
                  <DownloadBox item={item} index={index} isEdit={false} />
                )}
                {item?.component === "credentialBox" && (
                  <CredentialBox item={item} index={index} isEdit={false} />
                )}
                {item?.component === "contactBox" && (
                  <ContactBox item={item} index={index} isEdit={false} />
                )}
                {item?.component === "picture" && (
                  <Picture item={item} index={index} isEdit={false} />
                )}
                {item?.component === "list" && (
                  <List item={item} index={index} isEdit={false} />
                )}
                {item?.component === "spacer" && (
                  <Spacer item={item} index={index} isEdit={false} />
                )}
                {item?.component === "widget" && (
                  <Widget item={item} index={index} isEdit={false} />
                )}

                {nextComp &&
                  nextComp !== "spacer" &&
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
                          item?.component === "linkBox"
                        ? "h-10"
                        : item?.component === "picture" &&
                            item?.componentObj?.pictureSubTxt
                          ? "h-8"
                          : item?.component === "picture" &&
                              !item?.componentObj?.pictureSubTxt
                            ? "h-14"
                            : item?.component === "H4"
                              ? "h-4"
                              : "h-4" // default added
                  )}

                {!nextComp &&
                  item?.component !== "credentialBox" &&
                  gapComponent("h-16")}
              </div>
            );
          })}
      </>
    </Layout>
  );
};

export default PageView;

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { pageType, id } = context.params as { pageType: string; id: string };

  const validPageTypes = ["blog", "help", "n"];

  if (validPageTypes.includes(pageType) && id) {
    try {
      const response = await getPageDataByUrlTxtService(id);
      const responseData = response.data.data;

      if (!responseData) {
        console.log("No data received from the API");
      }

      let kit: PageJsonItem[] = [];
      if (Array.isArray(responseData?.kit)) {
        kit = responseData.kit.map(
          ({ componentName, componentArr, componentObj }: KitItem) => ({
            component: componentName,
            componentArr: componentArr ? JSON.parse(componentArr) : null,
            componentObj: componentObj ? JSON.parse(componentObj) : null,
          })
        );
      }

      const metaPicture = responseData?.picture
        ? `/meta/${responseData?.picture}`
        : null;
      const pageJson = kit;
      const pageSettings = responseData as PageSettingValues;

      if (!pageJson || !pageSettings) {
        return { notFound: true };
      }

      return {
        props: { pageJson, pageSettings, metaPicture },
      };
    } catch (error) {
      console.log("Error in getServerSideProps:", error);
      return { notFound: true };
    }
  }

  return { notFound: true };
};
