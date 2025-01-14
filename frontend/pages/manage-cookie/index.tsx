import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import H1 from "@blueprint/frontend/components/h1/h1";
import axiosInstance from "@blueprint/frontend/utils/axiosInstance";
import CustomSwitch from "@blueprint/frontend/components/switch/switch";
import H3 from "@blueprint/frontend/components/h3/h3";
import H2 from "@blueprint/frontend/components/h2/h2";
import { Layout } from "components/layout/layout";
import { useState, Fragment, useEffect } from "react";
import { getCookie } from "cookies-next";
import logger from "@blueprint/shared/utils/logger";

// The cookie management page that displays the cookie policy and allows users to manage their cookie preferences.
const cookie = (): JSX.Element => {
  const [essentialCookiesVisible, setEssentialCookiesVisible] = useState(false);
  const [externalCookiesVisible, setExternalCookiesVisible] = useState(false);
  const [hasAcceptedGoogleAnalytics, setHasAcceptedGoogleAnalytics] = useState(false);

  // Effect to check cookie consent status on component mount
  useEffect(() => {
    getCookie("cookieConsent") === "true" && setHasAcceptedGoogleAnalytics(true);
  }, []);

  // Handles the change event for the cookie consent switch.
  const switchChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setHasAcceptedGoogleAnalytics(e.target.checked);

    if (e.target.checked) {
      axiosInstance.post("/cookie/set", {
        name: "cookieConsent",
        value: "true",
        maxAge: 31536000,
      });
    } else {
      axiosInstance.delete("/cookie/delete-all");
    }
  };

  // Handles cookie acceptance or rejection based on the button clicked.
  const onCookieAcceptance = async (buttonId: string) => {
    try {
      if (buttonId === "accept") {
        // Set necessary cookies
        await axiosInstance.post("/cookie/set", {
          name: "cookieConsent",
          value: "true",
          maxAge: 31536000,
        });
      } else if (buttonId === "reject") {
        // Delete all cookies
        await axiosInstance.delete("/cookie/delete-all");
      }

      // router.push("/");
    } catch (error) {
      logger.error("Error in cookie acceptance:", error);
    }
  };

  // Content for the cookie management page
  const pageContent = [
    {
      title: "Cookieeinstellungen",
      paragraphs: [
        <>
          Wir benötigen Ihre Zustimmung, bevor Sie unsere Website weiter besuchen können. Falls Sie unter 16 Jahre alt sind und Ihre Zustimmung zu freiwilligen
          Diensten geben möchten, müssen Sie Ihre Erziehungsberechtigten um Erlaubnis bitten.
          <br />
          Wir verwenden Cookies und andere Technologien auf unserer Website. Einige von ihnen sind essenziell, während andere uns helfen, diese Website und Ihre
          Erfahrung zu verbessern. Personenbezogene Daten können verarbeitet werden (z. B. IP-Adressen), z. B. für personalisierte Anzeigen und Inhalte oder
          Anzeigen- und Inhaltsmessung. Weitere Informationen über die Verwendung Ihrer Daten finden Sie in unserer Datenschutzerklärung. Sie können Ihre
          Auswahl jederzeit unter Einstellungen widerrufen oder anpassen.
          <br />
          Mit einem Klick auf Cookies akzeptieren, stimmen Sie der Verwendung aller Cookies zu.
        </>,
        <div className="flex flex-wrap gap-3 md:gap-4 mt-5">
          <ButtonPrimary type="button" text={"Akzeptieren"} onClick={() => onCookieAcceptance("accept")} classes="w-28" />
          <ButtonSecondary type="button" text={"Ablehnen"} onClick={() => onCookieAcceptance("reject")} classes="w-28" />
        </div>,
      ],
    },
    {
      title: "Essenzielle Cookies",
      paragraphs: [
        <>
          Essenzielle Cookies ermöglichen grundlegende Funktionen und sind für die einwandfreie Funktion der Website erforderlich. Essenzielle Cookies sind
          dauerhaft aktiv und können nicht abgelehnt werden.
        </>,
        <div className="mt-5">
          <ButtonPrimary type="button" text="Cookies anzeigen" onClick={() => setEssentialCookiesVisible(!essentialCookiesVisible)} />
        </div>,
        <div className={`mt-5 ${essentialCookiesVisible ? "flex" : "hidden"}`}>
          <table width="100%">
            <thead>
              <tr className="border-b border-color0E0E0E">
                <th className="interFonts text-color3C3C3C font-medium text-base text-left py-4">Cookie</th>
                <th className="interFonts text-color3C3C3C font-medium text-base text-left py-4">Domain</th>
                <th className="interFonts text-color3C3C3C font-medium text-base text-left py-4">Gültigkeit</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="interFonts text-color707070 font-normal text-base text-left py-4">JWT-TOKEN</td>
                <td className="interFonts text-color707070 font-normal text-base text-left py-4">{process?.env?.NEXT_PUBLIC_LIVE_URL}</td>
                <td className="interFonts text-color707070 font-normal text-base text-left py-4">1h</td>
              </tr>
            </tbody>
          </table>
        </div>,
      ],
    },
    {
      type: "paragraph",
      title: "Externe Cookies",
      paragraphs: [
        <>
          Cookies oder andere Inhalte von Drittanbietern wie Video- und/oder Social-Media-Plattformen sind standardmäßig blockiert. Die von uns verwendeten
          Externen Cookies können Sie individuell oder allgemein akzeptieren.
        </>,
        <div className="mt-5">
          <ButtonPrimary type="button" text="Cookies anzeigen" onClick={() => setExternalCookiesVisible(!externalCookiesVisible)} />
        </div>,
        <div className={`mt-5 ${externalCookiesVisible ? "flex" : "hidden"}`}>
          Es werden keine externen Cookies verwendet.
          {/* <table width="100%">
            <thead>
              <tr className="border-b border-color0E0E0E">
                <th className="interFonts text-color3C3C3C font-medium text-base text-left py-4">Cookie</th>
                <th className="interFonts text-color3C3C3C font-medium text-base text-left py-4">Domain</th>
                <th className="interFonts text-color3C3C3C font-medium text-base text-left py-4">Gültigkeit</th>
                <th className="interFonts text-color3C3C3C font-medium text-base text-left py-4">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="interFonts text-color707070 font-normal text-base text-left py-4">Google Analytics</td>
                <td className="interFonts text-color707070 font-normal text-base text-left py-4">{process?.env?.NEXT_PUBLIC_LIVE_URL}</td>
                <td className="interFonts text-color707070 font-normal text-base text-left py-4">1 Jahr(e) 1 Monat(e)</td>
                <td>
                  <span
                    className="flex items-center gap-2 h-full"
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                  >
                    <CustomSwitch checked={hasAcceptedGoogleAnalytics} onChange={switchChangeHandler} />
                  </span>
                </td>
              </tr>
            </tbody>
          </table> */}
        </div>,
      ],
    },
  ];

  return (
    <Layout>
      <H1 text="Cookies" className="xs:w-full sm:w-full md:w-full lg:w-1/3 xl:w-1/4 pb-4" />
      <div className="h-6"></div>
      <H3 text="Wir schätzen Ihre Privatsphäre." className="sm:w-1/2" />
      <div className="h-10"></div>
      {pageContent.map((section, index) => (
        <Fragment key={index}>
          <H2 text={section.title} className="sm:w-1/2" />
          <div className="h-4"></div>
          {section.paragraphs.map((paragraph, index) => (
            <div key={`p${index}`} className={`sm:w-1/2 text-color707070 font-normal leading-normal${index === pageContent?.length - 1 ? " pb-8" : ""}`}>
              {paragraph}
            </div>
          ))}
          <div className="h-10"></div>
        </Fragment>
      ))}
    </Layout>
  );
};

export default cookie;
