import { Metadata } from "next";
import { notFound } from "next/navigation";
import H1 from "@blueprint/frontend/components/h1/h1";
import H2 from "@blueprint/frontend/components/h2/h2";
import H3 from "@blueprint/frontend/components/h3/h3";
import Error from "@blueprint/frontend/components/error/error";
import {
  PageJsonItem,
  ComponentItem,
} from "@blueprint/shared/interfaces/cms/cmsInterface";
import H4 from "@blueprint/frontend/components/h4/h4";
import { getPageDataByUrlTxtService } from "services/cms/cmsService";
import { Layout } from "components/layout/layout";
import MultiContactBox from "components/multiContactBox/multiContactbox";
import LinkBox from "views/cms/linkBox";
import BannerBox from "views/cms/bannerBox";
import Contact from "views/cms/contact";
import LinkTag from "views/cms/linkTag";
import DownloadBox from "views/cms/downloadBox";
import CredentialBox from "views/cms/credentialBox";
import ContactBox from "views/cms/contactBox";
import Picture from "views/cms/picture";
import List from "views/cms/list";
import Spacer from "views/cms/spacer";
import Widget from "views/cms/widget";

interface PageViewProps {
  params: { pageType: string; id: string };
}

export async function generateMetadata({
  params,
}: PageViewProps): Promise<Metadata> {
  const { id } = params;

  try {
    const response = await getPageDataByUrlTxtService(id);
    const pageSettings = response.data.data as any;

    return {
      title: pageSettings?.metaTitle || process.env.NEXT_PUBLIC_APP_NAME,
      description: pageSettings?.metaDesc || "",
      keywords: pageSettings?.metaKeywords?.join(", ") || "",
      openGraph: {
        title: pageSettings?.metaTitle || process.env.NEXT_PUBLIC_APP_NAME,
        description: pageSettings?.metaDesc || "",
        images: pageSettings?.picture ? [`/meta/${pageSettings?.picture}`] : [],
      },
      twitter: {
        title: pageSettings?.metaTitle || process.env.NEXT_PUBLIC_APP_NAME,
        description: pageSettings?.metaDesc || "",
        images: pageSettings?.picture ? [`/meta/${pageSettings?.picture}`] : [],
      },
    };
  } catch {
    return { title: "Not Found", description: "" };
  }
}

// ✅ This component is SERVER by default (no "use client")
export default async function PageView({ params }: PageViewProps) {
  const { pageType, id } = params;
  const validPageTypes = ["blog", "help", "n"];

  if (!validPageTypes.includes(pageType) || !id) {
    return notFound();
  }

  try {
    const response = await getPageDataByUrlTxtService(id);
    const responseData = response.data.data;

    if (!responseData) {
      return (
        <Layout>
          <Error />
        </Layout>
      );
    }

    const pageJson: ComponentItem[] = Array.isArray(responseData?.kit)
      ? responseData.kit.map(
          ({ componentName, componentArr, componentObj }: any) => ({
            component: componentName,
            componentArr: componentArr ? JSON.parse(componentArr) : undefined,
            componentObj: componentObj ? JSON.parse(componentObj) : undefined, // Convert null to undefined
          })
        )
      : [];

    const gapComponent = (className?: string) => {
      if (className) {
        return <div className={className}></div>;
      }
      return;
    };

    return (
      <Layout>
        {pageJson.map((item: ComponentItem, index: number) => {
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
                <H4 className="sm:w-1/2">{item?.componentObj?.title || ""}</H4>
              )}
              {item?.component === "bodyText" && (
                <H4 className="sm:w-1/2 text-color707070 font-normal leading-normal">
                  {item?.componentObj?.title || ""}
                </H4>
              )}
              {item?.component === "linkBox" && (
                <LinkBox
                  item={item as PageJsonItem}
                  index={index}
                  isEdit={false}
                />
              )}
              {item?.component === "multiContactBox" && (
                <MultiContactBox
                  item={item as PageJsonItem}
                  index={index}
                  isEdit={false}
                />
              )}
              {item?.component === "bannerBox" && (
                <BannerBox
                  item={item as PageJsonItem}
                  index={index}
                  isEdit={false}
                />
              )}
              {item?.component === "contactForm" && (
                <Contact
                  item={item as PageJsonItem}
                  index={index}
                  isEdit={false}
                />
              )}
              {item?.component === "link" && (
                <LinkTag
                  item={item as PageJsonItem}
                  index={index}
                  isEdit={false}
                />
              )}
              {item?.component === "downloadBox" && (
                <DownloadBox
                  item={item as PageJsonItem}
                  index={index}
                  isEdit={false}
                />
              )}
              {item?.component === "credentialBox" && (
                <CredentialBox
                  item={item as PageJsonItem}
                  index={index}
                  isEdit={false}
                />
              )}
              {item?.component === "contactBox" && (
                <ContactBox
                  item={item as PageJsonItem}
                  index={index}
                  isEdit={false}
                />
              )}
              {item?.component === "picture" && (
                <Picture
                  item={item as PageJsonItem}
                  index={index}
                  isEdit={false}
                />
              )}
              {item?.component === "list" && (
                <List
                  item={item as PageJsonItem}
                  index={index}
                  isEdit={false}
                />
              )}
              {item?.component === "spacer" && (
                <Spacer
                  item={item as PageJsonItem}
                  index={index}
                  isEdit={false}
                />
              )}
              {item?.component === "widget" && (
                <Widget
                  item={item as PageJsonItem}
                  index={index}
                  isEdit={false}
                />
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
      </Layout>
    );
  } catch (error) {
    console.error("Error fetching page data:", error);
    return notFound();
  }
}
