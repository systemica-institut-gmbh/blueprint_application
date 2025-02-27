"use client";

import React, { useContext, useEffect, useState } from "react";
import { AxiosError } from "axios";
import { useParams, useRouter } from "next/navigation";
import { SubmitHandler } from "react-hook-form";
import { AdminLayout } from "@blueprint/frontend/components/layout/layout";
import PrivateRoute from "@blueprint/frontend/components/privateRoute/privateRoute";
import { CMSContext } from "context/cms.context";
import Settings from "views/cms/settings";
import CmsKit from "views/cms/kit";
import {
  checkPageExistService,
  deleteFileService,
  saveFileService,
  updateSettingsService,
} from "services/cms/cmsService";
import {
  PageJsonItem,
  PageSettingValues,
  UpdateSettingsParams,
} from "@shared/interfaces/cmsInterface";
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm";
import ModelDialogue from "@blueprint/frontend/components/modelDialogue/modelDialogue";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";


/**
 * Kit component for managing and displaying CMS settings and elements.
 *
 * @returns {JSX.Element} The rendered Kit component.
 */
const Kit: React.FC = () => {
  const router = useRouter();
  const { pageId } = useParams();
  const [actionTitle, setActionTitle] = useState("Neues Element");
  const [confirmationText, setConfirmationText] = useState(
    "Bitte wählen Sie das neue Element."
  );

  // Extract context state and dispatch function from CMSContext.
  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => { },
  };

  useEffect(() => {
    // Update actionTitle and confirmationText based on the component type.
    if (CMSState?.elementModelOpen === true) {
      let componentType = (CMSState?.tempElement as PageJsonItem)?.component;
      switch (componentType) {
        case "contactForm":
          setActionTitle("Contact Element");
          setConfirmationText(
            "Bitte geben Sie die email des Empfängers ein, der eine E-Mail erhalten soll."
          );
          break;
        case "linkBox":
          setActionTitle("Link Element");
          setConfirmationText("Bitte fügen Sie den Link zur Eingabe hinzu.");
          break;
        case "link":
          setActionTitle("Link Element");
          setConfirmationText("Bitte geben Sie den Link ein.");
          break;
        case "picture":
          setActionTitle("Picture Element");
          setConfirmationText(
            "Bitte geben Sie den Alternativtext für das Bild ein"
          );
          break;
        case "spacer":
          setActionTitle("Spacer Element");
          setConfirmationText("Bitte fügen Sie die Höhe in Pixel hinzu");
          break;
        case "widget":
          setActionTitle("Widget Element");
          setConfirmationText(
            "Bitte geben Sie entsprechenden HTML Code an. Javascript Code muss in <script></script> und CSS in <style></style> tags gewrapped sein."
          );
          break;
        default:
          // Default case if no matching component type is found.
          setActionTitle("Neues Element");
          setConfirmationText("Bitte wählen Sie das neue Element.");
      }
    }
  }, [CMSState?.elementModelOpen, CMSState?.tempElement]);

  /**
   * Handles form submission for page settings.
   * @param {PageSettingValues} data - The form data.
   */
  const handlePageSettingsSubmit: SubmitHandler<PageSettingValues> = async (
    data
  ) => {
    console.log("data", data);
    try {
      // Process and clean H1 value for URL.
      const pageVal = data.page;

      const pageSettings = data as PageSettingValues;
      let metaPicture: string | File[] | undefined = data?.metaPicture;
      console.log("typeof metaPicture", typeof metaPicture);
      console.log("metaPicture?.length", metaPicture?.length);

      // Convert metaPicture to base64 if it's an object and not empty.
      if (typeof metaPicture === "object" && metaPicture?.length > 0) {
        const file = metaPicture[0];
        // Check if file size is <= 1MB
        const formData = new FormData();
        formData.append("path", "meta");
        formData.append("filename", `meta${Date.now()}`);
        formData.append("file", file);

        const response = await saveFileService(formData);

        if (response?.status === 200) {
          let metaPictureDelete: string | undefined =
            typeof metaPicture === "string" ? metaPicture : undefined;

          if (metaPictureDelete) {
            await deleteFileService({
              data: {
                path: "meta",
                filename: metaPictureDelete,
              },
            });
          }

          metaPicture = response?.data?.data;
        }
      }

      // Prepare payload for API call.
      const payload = {
        indexPage: pageSettings?.indexPage === "true" ? true : false,
        structuredData: pageSettings?.structuredData || null,
        metaTitle: pageSettings?.metaTitle || "",
        metaDesc: pageSettings?.metaDesc || "",
        metaKeywords: pageSettings?.metaKeywords || null,
        urlTxt: pageSettings?.urlTxt,
        page: pageVal?.trim(),
        picture: metaPicture || "",
        pageType: pageSettings?.pageType || "",
        id: pageId ? pageId : "",
      } as UpdateSettingsParams;

      if (pageId) {
        // Update settings if pageId is present.
        const response = await updateSettingsService(payload);
        if (response?.status === 200) {
          CMSDispatch({
            type: "REMOVE_PAGE_DATA",
          });
          router.push(`/app/cms`);
        }
      } else {
        // Check if the page exists if pageId is not present.
        const response = await checkPageExistService({
          urlTxt: data.urlTxt,
          id: pageId,
        });
        if (response?.status === 200) {
          CMSDispatch({
            type: "IS_PAGE_SET_OR_KIT",
            payload: { isPageSetOrKit: false },
          });
          CMSDispatch({
            type: "PAGE_SETTINGS",
            payload: {
              pageSettings: payload,
            },
          });
        }
      }
    } catch (error) {
      // Handle errors with errorResponseApiHandler.
      errorResponseApiHandler(error as AxiosError, router);
    }
  };

  return (
    <PrivateRoute allowedRoles={[1, 2] /* Superadmin and admin can access */}>
      <AdminLayout>
        <>
          {CMSState?.isPageSetOrKit && (
            <HookFormProvider onSubmit={handlePageSettingsSubmit}>
              <Settings />
            </HookFormProvider>
          )}
          {!CMSState?.isPageSetOrKit && <CmsKit />}
        </>
        <ModelDialogue
          open={CMSState?.elementModelOpen || false}
          onClose={() => {
            CMSDispatch({
              type: "ELEMENT_MODEL",
              payload: { elementModelOpen: false, elementModelContent: null },
            });
          }}
          title={actionTitle}
          sx={{
            top: "0",
            left: "0",
            width: "100%",
            height: "100%",
            transform: "unset",
          }}
        >
          <div className={`interFonts text-color707070 text-base font-normal`}>
            {confirmationText}
          </div>
          {CMSState?.elementModelContent}
        </ModelDialogue>
      </AdminLayout>
    </PrivateRoute>
  );
};

export default Kit;
