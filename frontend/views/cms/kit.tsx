import { useContext } from "react";
import { AxiosError } from "axios";
import { useRouter } from "next/router";
import { PageSettingValues } from "@shared/interfaces/cmsInterface";
import { CMSState } from "@shared/interfaces/contextInterface";
import fileToBase64 from "@shared/utils/fileToBase64";
import { themeMessages } from "@shared/constants";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { CMSContext } from "context/cms.context";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import KitComponents from "./kitComponents";
import { deleteFileService, saveService, updateKitService } from "services/cms/cmsService";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";

/**
 * CmsKit component handles the CMS kit operations, including validating the page data,
 * updating or saving the kit, and managing file deletions.
 *
 * @returns {JSX.Element} The rendered component with page settings, KitComponents, and action buttons.
 */
const CmsKit = () => {
  const router = useRouter();
  const { pageId } = router.query;

  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {} as CMSState,
    dispatch: () => {},
  };

  /**
   * Validates the URL format.
   *
   * @param {string | undefined} url - The URL to be validated.
   * @returns {boolean} True if the URL is valid, otherwise false.
   */
  const isValidUrl = (url: string | undefined) => {
    if (!url) return false;
    // Regular expression to validate URL
    const urlPattern = /^(https?:\/\/)?([\w.]+)\.([a-z]{2,})([\w\/]*)*$/;
    return urlPattern.test(url.trim());
  };

  /**
   * Checks if a component and its items are valid.
   *
   * @param {string} component - The component to be checked.
   * @returns {boolean} True if the component is valid, otherwise false.
   */
  const isComponentValid = (component: string) =>
    CMSState?.pageJson &&
    CMSState.pageJson
      .filter((item) => item?.component === component)
      .every(
        (item) =>
          item?.componentArr &&
          item.componentArr.every(
            (row) => row && row?.title?.trim() !== "" && row?.bodyTxt?.trim() !== "" && (component !== "linkBox" || (row?.link ? isValidUrl(row?.link) : true))
          )
      );

  /**
   * Validates the entire page JSON based on various components and fields.
   *
   * @returns {boolean} True if the entire page JSON is valid, otherwise false.
   */
  const checkValidJson = () => {
    const isLinkBoxValid = isComponentValid("linkBox");
    const isBannerBoxValid = isComponentValid("bannerBox");

    const isValueAdded =
      CMSState?.pageJson &&
      CMSState.pageJson
        .filter((item) => item?.component === "H2" || item?.component === "H3" || item?.component === "H4" || item?.component === "bodyText")
        .every((item) => item?.componentObj?.title && item.componentObj?.title.trim() !== "");

    const isContactValid = CMSState?.pageJson
      ?.filter((item) => item?.component === "contactForm")
      .every((contactItem) => {
        return contactItem?.componentObj?.email?.trim() !== "";
      });

    const isLinkValid = CMSState?.pageJson
      ?.filter((item) => item?.component === "link")
      .every((linkItem) => {
        return (
          linkItem?.componentObj?.linkUrl?.trim() !== "" &&
          linkItem?.componentObj?.linkName?.trim() !== "" &&
          isValidUrl(linkItem?.componentObj?.linkUrl?.trim())
        );
      });

    const isDownloadValid = CMSState?.pageJson
      ?.filter((item) => item?.component === "downloadBox")
      .every((downloadItem) => {
        return downloadItem?.componentObj?.file?.trim() !== "" && downloadItem?.componentObj?.fileName?.trim() !== "";
      });

    const isCredentialValid = CMSState?.pageJson
      ?.filter((item) => item?.component === "credentialBox")
      .every((credentialItem) => {
        return (
          credentialItem?.componentObj?.tagLineHeader?.trim() !== "" &&
          credentialItem?.componentObj?.tagLineHeaderBody?.trim() !== "" &&
          credentialItem?.componentArr?.every((row) => {
            return (
              row?.tagLineBody?.trim() !== "" &&
              row?.tagLineFirma?.trim() !== "" &&
              row?.tagLineTitle?.trim() !== "" &&
              row?.tagLineVorname?.trim() !== "" &&
              row?.file?.trim() !== ""
            );
          })
        );
      });

    const isMultiContactBoxValid = CMSState?.pageJson
      ?.filter((item) => item?.component === "multiContactBox")
      .every((contactItem) => {
        const email = contactItem?.componentObj?.email?.trim();
        if (email) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
          const isEmailValid = emailRegex.test(email as string);
          return (email !== "" || email !== undefined || email !== null) && isEmailValid;
        }
        return false;
      });

    const isContactBoxValid = CMSState?.pageJson
      ?.filter((item) => item?.component === "contactBox")
      .every((contactBoxItem) => {
        const email = contactBoxItem?.componentObj?.contactForm?.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        const isEmailValid = emailRegex.test(email as string);

        return (
          contactBoxItem?.componentObj?.contactBodyTxt?.trim() !== "" &&
          contactBoxItem?.componentObj?.contactVorname?.trim() !== "" &&
          contactBoxItem?.componentObj?.contactNumber?.trim() !== "" &&
          isEmailValid
        );
      });
    const isPictureValid = CMSState?.pageJson
      ?.filter((item) => item?.component === "picture")
      .every((pictureItem) => {
        return pictureItem?.componentObj?.pictureAltTxt?.trim() !== "" && pictureItem?.componentObj?.file?.trim() !== "";
      });
    const isListValid = CMSState?.pageJson
      ?.filter((item) => item?.component === "list")
      .every((listItem) => {
        return listItem?.componentArr?.every((row) => {
          return row?.listItem?.trim() !== "";
        });
      });

    return (
      isLinkBoxValid &&
      isBannerBoxValid &&
      isLinkValid &&
      isDownloadValid &&
      isMultiContactBoxValid &&
      isContactValid &&
      isValueAdded &&
      isCredentialValid &&
      isContactBoxValid &&
      isPictureValid &&
      isListValid
    );
  };

  /**
   * Handles the confirmation action, which involves validating the page data,
   * updating or saving the kit, and deleting any files marked for deletion.
   *
   * @returns {Promise<void>}
   */
  const handleConfirm = async () => {
    try {
      const checkValid = checkValidJson();
      if (checkValid) {
        let response = null;
        if (pageId) {
          // Update the kit with the current page JSON
          const payload = {
            id: pageId ? pageId : "",
            kit: JSON.stringify(CMSState?.pageJson),
          };

          response = await updateKitService(payload);
        } else {
          // Save a new kit with page settings
          const pageSettings = CMSState?.pageSettings as PageSettingValues;
          const h1Val = pageSettings?.h1 || "";
          const titleH1 = h1Val
            ?.trim()
            ?.replace(/[^\w\s]/gi, "")
            ?.replace(/\s+/g, "-");

          let base64MetaPicture: string | File[] | undefined = pageSettings?.metaPicture;

          if (typeof pageSettings?.metaPicture === "object" && pageSettings?.metaPicture?.length > 0) {
            const base64Result = await fileToBase64(pageSettings.metaPicture[0]);
            base64MetaPicture = base64Result !== null ? base64Result : undefined;
          }
          const payload = {
            indexPage: pageSettings?.indexPage,
            structuredData: pageSettings?.structuredData || null,
            metaTitle: pageSettings?.metaTitle || "",
            metaDesc: pageSettings?.metaDesc || "",
            metaKeywords: pageSettings?.metaKeywords || null,
            urlTxt: titleH1,
            h1: h1Val?.trim(),
            h3: pageSettings?.h3 || "",
            picture: base64MetaPicture,
            pageType: pageSettings?.pageType || "",
            kit: JSON.stringify(CMSState?.pageJson),
          } as PageSettingValues;

          response = await saveService(payload);
        }
        if (response?.status === 200) {
          CMSDispatch({ type: "REMOVE_PAGE_DATA" });
          router.push(`/app/cms`);
        }
      } else {
        toast.custom(<Toast message={themeMessages?.PageNotConfigured} />);
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    }

    // Delete files marked for deletion
    const fileToBeDelete = CMSState?.fileToBeDelete;
    if (fileToBeDelete && fileToBeDelete.length > 0) {
      await Promise.all(
        fileToBeDelete?.map(async (i) => {
          await deleteFileService({ data: { path: `components/${i.componentName}`, filename: i.fileName } });
        })
      );
    }
  };

  return (
    <>
      {CMSState?.pageSettings && "h1" in CMSState.pageSettings && <Breadcrumbs breadcrumbs={[{ href: "", text: CMSState.pageSettings.h1 }]} />}
      <KitComponents />
      <div className="pt-8 grid grid-cols-12">
        <div className="col-span-6 text-left">
          <ButtonSecondary
            type="button"
            text="Zurück"
            classes="w-28"
            onClick={() => {
              router.back();
              CMSDispatch({ type: "REMOVE_PAGE_DATA" });
            }}
          />
        </div>
        <div className="col-span-6 text-right">
          <ButtonPrimary
            type="button"
            text="Bestätigen"
            classes="w-28 ml-6"
            disabled={!CMSState?.pageJson || CMSState.pageJson.length === 0}
            onClick={() => CMSState?.pageJson?.length && handleConfirm()}
          />
        </div>
      </div>
    </>
  );
};

export default CmsKit;
