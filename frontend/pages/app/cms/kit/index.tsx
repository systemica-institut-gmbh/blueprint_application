import React, { useContext, useEffect, useState } from "react";
import { AxiosError } from "axios";
import { useRouter } from "next/router";
import { SubmitHandler } from "react-hook-form";
import { AdminLayout } from "components/layout/layout";
import PrivateRoute from "components/privateRoute/privateRoute";
import { CMSContext } from "context/cms.context";
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm";
import ModelDialogue from "@blueprint/frontend/components/modelDialogue/modelDialogue";
import { PageJsonItem, PageSettingValues, UpdateSettingsParams } from "@main/shared/interfaces/cmsInterface";
import fileToBase64 from "@main/shared/utils/fileToBase64";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import Settings from "views/cms/settings";
import CmsKit from "views/cms/kit";
import { checkPageExistService, updateSettingsService } from "services/cms/cmsService";

const Kit: React.FC = () => {
  const router = useRouter();
  const { pageId } = router.query;
  const [actionTitle, setActionTitle] = useState("Neues Element");
  const [confirmationText, setConfirmationText] = useState("Bitte wählen Sie das neue Element.");

  const { state: CMSState, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  useEffect(() => {
    if (CMSState?.elementModelOpen === true) {
      let componentType = (CMSState?.tempElement as PageJsonItem)?.component;
      if (componentType === "contactForm") {
        setActionTitle("Contact Element");
        setConfirmationText("Bitte geben Sie die email des Empfängers ein, der eine E-Mail erhalten soll.");
      } else if (componentType === "linkBox") {
        setActionTitle("Link Element");
        setConfirmationText("Bitte fügen Sie den Link zur Eingabe hinzu.");
      } else if (componentType === "link") {
        setActionTitle("Link Element");
        setConfirmationText("Bitte geben Sie den Link ein.");
      } else if (componentType === "picture") {
        setActionTitle("Picture Element");
        setConfirmationText("Bitte geben Sie den Alternativtext für das Bild ein");
      } else if (componentType === "spacer") {
        setActionTitle("Spacer Element");
        setConfirmationText("Bitte fügen Sie die Höhe in Pixel hinzu");
      } else if (componentType === "widget") {
        setActionTitle("Widget Element");
        setConfirmationText(
          "Bitte geben Sie entsprechenden HTML Code an. Javascript Code muss in <script></script> und CSS in <style></style> tags gewrapped sein."
        );
      }
    }
  }, [CMSState?.elementModelOpen, CMSState?.tempElement]);

  const handlePageSettingsSubmit: SubmitHandler<PageSettingValues> = async (data) => {
    try {
      const h1Val = data.h1;
      const titleH1 = h1Val
        ?.trim()
        ?.replace(/[^\w\s]/gi, "")
        ?.replace(/\s+/g, "-");

      const pageSettings = data as PageSettingValues;
      let base64MetaPicture: string | File[] | undefined = pageSettings?.metaPicture;

      if (typeof pageSettings?.metaPicture === "object" && pageSettings?.metaPicture?.length > 0) {
        const base64Result = await fileToBase64(pageSettings.metaPicture[0]);
        base64MetaPicture = base64Result !== null ? base64Result : undefined;
      }

      const payload = {
        indexPage: pageSettings?.indexPage === "true" ? true : false,
        structuredData: pageSettings?.structuredData || null,
        metaTitle: pageSettings?.metaTitle || "",
        metaDesc: pageSettings?.metaDesc || "",
        metaKeywords: pageSettings?.metaKeywords || null,
        urlTxt: titleH1,
        h1: h1Val?.trim(),
        h3: pageSettings?.h3 || "",
        picture: base64MetaPicture || "",
        pageType: pageSettings?.pageType || "",
        id: pageId ? pageId : "",
      } as UpdateSettingsParams;

      if (pageId) {
        const response = await updateSettingsService(payload);
        if (response?.status === 200) {
          CMSDispatch({
            type: "REMOVE_PAGE_DATA",
          });
          router.push(`/app/cms`);
        }
      } else {
        const response = await checkPageExistService({
          urlTxt: titleH1,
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
          sx={{ top: "0", left: "0", width: "100%", height: "100%", transform: "unset" }}
        >
          <div className={`interFonts text-color707070 text-base font-normal`}>{confirmationText}</div>
          {CMSState?.elementModelContent}
        </ModelDialogue>
      </AdminLayout>
    </PrivateRoute>
  );
};

export default Kit;
