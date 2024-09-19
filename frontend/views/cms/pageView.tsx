import { PageJsonItem } from "@shared/interfaces/cmsInterface";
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

interface PageViewProps {
  pageJson: PageJsonItem[] | null;
}

const PageView: React.FC<PageViewProps> = ({ pageJson }) => {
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
    <>
      <>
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
                {item?.component === "linkBox" && <LinkBox item={item} index={index} isEdit={isEdit} />}
                {item?.component === "multiContactBox" && <MultiContactBox item={item} index={index} isEdit={isEdit} />}
                {item?.component === "bannerBox" && <BannerBox item={item} index={index} isEdit={isEdit} />}
                {item?.component === "contactForm" && <Contact item={item} index={index} isEdit={isEdit} />}
                {item?.component === "link" && <LinkTag item={item} index={index} isEdit={isEdit} />}
                {item?.component === "downloadBox" && <DownloadBox item={item} index={index} isEdit={isEdit} />}
                {item?.component === "credentialBox" && <CredentialBox item={item} index={index} isEdit={isEdit} />}
                {item?.component === "contactBox" && <ContactBox item={item} index={index} isEdit={isEdit} />}
                {item?.component === "picture" && <Picture item={item} index={index} isEdit={isEdit} />}
                {item?.component === "list" && <List item={item} index={index} isEdit={isEdit} />}
                {item?.component === "spacer" && <Spacer item={item} index={index} isEdit={isEdit} />}
                {item?.component === "widget" && <Widget item={item} index={index} isEdit={isEdit} />}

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
                      : "h-4" // default added
                  )}

                {!nextComp && item?.component !== "credentialBox" && gapComponent("h-16")}
              </Fragment>
            );
          })}
      </>
    </>
  );
};

export default PageView;
