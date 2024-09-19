// pages/[id].tsx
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
import { Fragment } from "react";
import { Layout } from "components/layout/layout";
import { PageJsonItem, PageSettingValues } from "@shared/interfaces/cmsInterface";
import { GetServerSideProps } from "next";
import { fetchPageData } from "services/cms/cmsService";

interface PageViewProps {
  pageJson: PageJsonItem[] | null;
  pageSettings: PageSettingValues | null;
  metaPicture: string;
}

const PageView: React.FC<PageViewProps> = ({ pageJson, pageSettings, metaPicture }) => {
  const gapComponent = (className?: string) => {
    if (className) {
      return <div className={className}></div>;
    }
    return;
  };

  return (
    <Layout>
      {Object.keys(pageSettings || {}).length > 0 ? (
        <>
          <Head>
            <title>{`${process?.env?.NEXT_PUBLIC_APP_NAME} ${pageSettings?.page ? ` - ${pageSettings?.page}` : ""}`}</title>
            {pageSettings?.metaTitle && <meta name="title" content={pageSettings.metaTitle} />}
            {pageSettings?.metaDesc && <meta name="description" content={pageSettings.metaDesc} />}
            {pageSettings?.metaKeywords && <meta name="keywords" content={pageSettings.metaKeywords.join(", ")} />}
            {pageSettings?.structuredData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: pageSettings.structuredData }} />}
            {pageSettings?.indexPage && <link rel="canonical" href={typeof window !== "undefined" ? window.location.href : ""} key="canonical" />}
            {pageSettings?.metaTitle && <meta property="og:title" content={pageSettings.metaTitle} />}
            {pageSettings?.metaDesc && <meta property="og:description" content={pageSettings.metaDesc} />}
            {metaPicture && <meta property="og:image" content={metaPicture} />}
            {pageSettings?.metaTitle && <meta name="twitter:title" content={pageSettings.metaTitle} />}
            {pageSettings?.metaDesc && <meta name="twitter:description" content={pageSettings.metaDesc} />}
            {metaPicture && <meta name="twitter:image" content={metaPicture} />}
          </Head>

          {pageJson &&
            pageJson.map((item, index) => {
              const nextComp = pageJson[index + 1]?.component;

              return (
                <Fragment key={index}>
                  {item?.component === "H1" && <H1 text={item?.componentObj?.title || ""} className="xs:w-full sm:w-full md:w-full lg:w-1/3 xl:w-1/4 pb-4" />}
                  {item?.component === "H2" && <H2 text={item?.componentObj?.title || ""} className="sm:w-1/2" />}
                  {item?.component === "H3" && <H3 text={item?.componentObj?.title || ""} className="sm:w-1/2" />}
                  {item?.component === "H4" && <H4 text={item?.componentObj?.title || ""} className="sm:w-1/2" />}
                  {item?.component === "bodyText" && (
                    <H4 text={item?.componentObj?.title || ""} className="sm:w-1/2 text-color707070 font-normal leading-normal" />
                  )}
                  {item?.component === "linkBox" && <LinkBox item={item} index={index} isEdit={false} />}
                  {item?.component === "multiContactBox" && <MultiContactBox item={item} index={index} isEdit={false} />}
                  {item?.component === "bannerBox" && <BannerBox item={item} index={index} isEdit={false} />}
                  {item?.component === "contactForm" && <Contact item={item} index={index} isEdit={false} />}
                  {item?.component === "link" && <LinkTag item={item} index={index} isEdit={false} />}
                  {item?.component === "downloadBox" && <DownloadBox item={item} index={index} isEdit={false} />}
                  {item?.component === "credentialBox" && <CredentialBox item={item} index={index} isEdit={false} />}
                  {item?.component === "contactBox" && <ContactBox item={item} index={index} isEdit={false} />}
                  {item?.component === "picture" && <Picture item={item} index={index} isEdit={false} />}
                  {item?.component === "list" && <List item={item} index={index} isEdit={false} />}
                  {item?.component === "spacer" && <Spacer item={item} index={index} isEdit={false} />}
                  {item?.component === "widget" && <Widget item={item} index={index} isEdit={false} />}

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
                          item?.component === "linkBox" ||
                          item?.component === "picture"
                        ? "h-10"
                        : item?.component === "H4"
                        ? "h-4"
                        : "h-4"
                    )}

                  {!nextComp && item?.component !== "credentialBox" && gapComponent("h-16")}
                </Fragment>
              );
            })}
        </>
      ) : (
        <Error />
      )}
    </Layout>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const id = context.query.id as string | undefined;

  if (id) {
    try {
      const { pageJson, pageSettings, metaPicture } = await fetchPageData(id);

      return {
        props: {
          pageJson,
          pageSettings,
          metaPicture,
        },
      };
    } catch (error) {
      console.error("Error in getServerSideProps:", error);
      return {
        props: {
          pageJson: null,
          pageSettings: null,
          metaPicture: "",
        },
      };
    }
  } else {
    console.log("id is undefined");
    return {
      props: {
        pageJson: null,
        pageSettings: null,
        metaPicture: "",
      },
    };
  }
};

export default PageView;
