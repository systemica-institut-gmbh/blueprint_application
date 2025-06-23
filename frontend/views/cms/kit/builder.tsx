"use client";

import { useContext } from "react";
import { AxiosError } from "axios";
import { useParams, useRouter } from "next/navigation";
import Breadcrumbs from "@blueprint/frontend/components/breadCrumbs/breadCrumbs";
import {
  PageJsonItem,
  PageSettingValues,
} from "@blueprint/shared/interfaces/cms/cmsInterface";
import { CMSState } from "@blueprint/shared/interfaces/contextInterface";
import fileToBase64 from "@blueprint/shared/utils/file/fileToBase64";
import { themeMessages } from "@blueprint/shared/constants";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import {
  deleteFileService,
  saveFileService,
  saveService,
  updateKitService,
} from "services/cms/cmsService";
import KitComponents from "./components";
import { CMSContext } from "context/cms.context";

/**
 * CmsKitBuilder component handles the CMS kit operations, including validating the page data,
 * updating or saving the kit, and managing file deletions.
 *
 * @returns {JSX.Element} The rendered component with page settings, KitComponents, and action buttons.
 */
const CmsKitBuilder: React.FC = () => {
  const router = useRouter();
  const { pageId } = useParams();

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
    const urlPattern =
      /^(https?:\/\/)?([a-zA-Z0-9.-]+)\.([a-zA-Z]{2,})(\/[\w\-\/?=%.]*)*$/;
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
            (row) =>
              row &&
              row?.title?.trim() !== "" &&
              row?.bodyTxt?.trim() !== "" &&
              (component !== "linkBox" ||
                (row?.link ? isValidUrl(row?.link) : true))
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
        .filter(
          (item) =>
            item?.component === "H2" ||
            item?.component === "H3" ||
            item?.component === "H4" ||
            item?.component === "bodyText"
        )
        .every(
          (item) =>
            item?.componentObj?.title && item.componentObj?.title.trim() !== ""
        );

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
        return (
          downloadItem?.componentObj?.file?.trim() !== "" &&
          downloadItem?.componentObj?.fileName?.trim() !== ""
        );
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
          return (
            (email !== "" || email !== undefined || email !== null) &&
            isEmailValid
          );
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
        return (
          pictureItem?.componentObj?.pictureAltTxt?.trim() !== "" &&
          pictureItem?.componentObj?.fileBlob
        );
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
        let kit = CMSState?.pageJson;
        let finalJson: PageJsonItem[] = [];

        await Promise.all(
          kit?.map(async (item, index) => {
            if (item.component === "picture") {
              // Ensure componentObj is not undefined
              const componentObj = item.componentObj || {};
              const filename = `picture${Date.now().toString()}`;

              let blob = componentObj.fileBlob;
              if (blob) {
                const formData = new FormData();
                formData.append("path", "components/picture");
                formData.append("filename", filename);
                formData.append("file", blob);
                const response = await saveFileService(formData);
                const fileName = response?.data?.data;
                if (response?.status === 200) {
                  let oldfile = componentObj.file;
                  componentObj.file = fileName;
                  if (oldfile) {
                    await deleteFileService({
                      data: {
                        path: "components/picture",
                        filename: oldfile,
                      },
                    });
                  }
                }
              }

              let pushObj = { ...item, componentObj };
              finalJson.push(pushObj);
            } else {
              finalJson.push(item);
            }
          }) || []
        );
        if (pageId) {
          const payload = {
            id: pageId ? pageId : "",
            kit: JSON.stringify(finalJson),
          };

          response = await updateKitService(payload);
        } else {
          const pageSettings = CMSState?.pageSettings as PageSettingValues;
          const pageVal = pageSettings?.page || "";

          let base64MetaPicture: string | File[] | undefined =
            pageSettings?.metaPicture;

          if (
            typeof pageSettings?.metaPicture === "object" &&
            pageSettings?.metaPicture?.length > 0
          ) {
            const base64Result = await fileToBase64(
              pageSettings.metaPicture[0]
            );
            base64MetaPicture =
              base64Result !== null ? base64Result : undefined;
          }
          const payload = {
            indexPage: pageSettings?.indexPage,
            structuredData: pageSettings?.structuredData || null,
            metaTitle: pageSettings?.metaTitle || "",
            metaDesc: pageSettings?.metaDesc || "",
            metaKeywords: pageSettings?.metaKeywords || null,
            page: pageVal?.trim(),
            urlTxt: pageSettings?.urlTxt || "",
            picture: base64MetaPicture,
            pageType: pageSettings?.pageType || "",
            kit: JSON.stringify(finalJson),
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

    const fileToBeDelete = CMSState?.fileToBeDelete;
    if (fileToBeDelete && fileToBeDelete.length > 0) {
      await Promise.all(
        fileToBeDelete.map(async (i) => {
          await deleteFileService({
            data: {
              path: `components/${i.componentName}`,
              filename: i.fileName,
            },
          });
        })
      );
    }
  };

  return (
    <>
      {CMSState?.pageSettings && "page" in CMSState.pageSettings && (
        <Breadcrumbs
          breadcrumbs={[{ href: "", text: CMSState.pageSettings.page }]}
        />
      )}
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

export default CmsKitBuilder;
