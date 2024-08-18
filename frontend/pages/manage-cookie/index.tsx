import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import H1 from "@blueprint/frontend/components/h1/h1";
import H4 from "@blueprint/frontend/components/h3/h3";
import axiosInstance from "@blueprint/frontend/utils/axiosInstance";
import CustomSwitch from "@blueprint/frontend/components/switch/switch";
import { Layout } from "components/layout/layout";
import { themeColors } from "constants/colorCodes";
import { useRouter } from "next/router";
import { useState, Fragment, useEffect } from "react";
import { getCookie } from "cookies-next";

const essentialCookieCards = {
  cols: ["Cookie", "Domain", "Gültigkeit"],
  rows: [["XSRF-TOKEN", process?.env?.NEXT_PUBLIC_LIVE_URL, "1h"]],
};

const externalCookieCards = {
  cols: ["Cookie", "Domain", "Gültigkeit", "Action"],
  rows: [["Google Analytics", process?.env?.NEXT_PUBLIC_LIVE_URL, "1 Jahr(e) 1 Monat(e)"]],
};

/**
 * Renders a simple shadow card with the provided text.
 *
 * @param {Object} props - The props for the SimpleShadowCard component.
 * @param {string} props.text - The text to display inside the card.
 * @returns {JSX.Element} The rendered SimpleShadowCard component.
 */
const SimpleShadowCard = ({ text }: { text: string }) => (
  <span className="bg-white shadow-[0px_0px_10px_0px_rgba(20,20,20,0.1)] p-3 md:p-4 rounded-lg text-PrimaryHoverBtnColor text-sm font-[500] text-nowrap">
    {text}
  </span>
);

// The cookie management page that displays the cookie policy and allows users to manage their cookie preferences.
const cookie = (): JSX.Element => {
  const router = useRouter();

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

      router.push("/");
    } catch (error) {
      console.error("Error in cookie acceptance:", error);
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
        </>,
        <>
          Wir verwenden Cookies und andere Technologien auf unserer Website. Einige von ihnen sind essenziell, während andere uns helfen, diese Website und Ihre
          Erfahrung zu verbessern. Personenbezogene Daten können verarbeitet werden (z. B. IP-Adressen), z. B. für personalisierte Anzeigen und Inhalte oder
          Anzeigen- und Inhaltsmessung. Weitere Informationen über die Verwendung Ihrer Daten finden Sie in unserer Datenschutzerklärung. Sie können Ihre
          Auswahl jederzeit unter Einstellungen widerrufen oder anpassen.
        </>,
        <>Mit einem Klick auf Cookies akzeptieren, stimmen Sie der Verwendung aller Cookies zu.</>,
        <>
          <div className="flex flex-wrap gap-3 md:gap-4">
            <ButtonPrimary type="button" text={"Akzeptieren"} onClick={() => onCookieAcceptance("accept")} classes="w-28" />
            <ButtonSecondary type="button" text={"Ablehnen"} onClick={() => onCookieAcceptance("reject")} classes="w-28" />
          </div>
        </>,
      ],
    },
    {
      title: "Essenzielle Cookies",
      paragraphs: [
        <>
          Essenzielle Cookies ermöglichen grundlegende Funktionen und sind für die einwandfreie Funktion der Website erforderlich. Essenzielle Cookies sind
          dauerhaft aktiv und können nicht abgelehnt werden.
        </>,
        <>
          <ButtonPrimary type="button" text="Cookies anzeigen" onClick={() => setEssentialCookiesVisible(!essentialCookiesVisible)} />
        </>,
        <>
          <div
            className={`tabs-container md:max-w-6xl mx-auto ${
              essentialCookiesVisible ? "flex" : "hidden"
            } gap-4 sm:gap-5 overflow-x-scroll no-scrollbar px-2 pb-5`}
          >
            {/* Map over essentialCookieCards rows and display them in shadow boxes */}
            {essentialCookieCards.rows.map((tab, index) => (
              <Fragment key={index}>
                {tab.map((cell, index) => (
                  <div key={index} className="flex flex-col gap-3">
                    <h5 className="text-color3C3C3C text-sm font-medium w-44">{essentialCookieCards.cols[index]}</h5>
                    <SimpleShadowCard text={cell || ""} />
                  </div>
                ))}
              </Fragment>
            ))}
          </div>
        </>,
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
        <>
          <ButtonPrimary type="button" text="Cookies anzeigen" onClick={() => setExternalCookiesVisible(!externalCookiesVisible)} />
        </>,
        <>
          <div
            className={`tabs-container md:max-w-6xl mx-auto ${
              externalCookiesVisible ? "flex" : "hidden"
            } gap-4 sm:gap-5 overflow-x-scroll no-scrollbar px-2 pb-5`}
          >
            {/* Map over externalCookieCards rows and display them in shadow boxes */}
            {externalCookieCards.rows.map((tab, index) => (
              <Fragment key={index}>
                {tab.map((cell, index) => (
                  <div key={index} className="flex flex-col gap-3">
                    <h5 className="text-color3C3C3C text-sm font-medium w-44">{externalCookieCards.cols[index]}</h5>
                    <SimpleShadowCard text={cell || ""} />
                  </div>
                ))}

                <div key={index} className="flex flex-col gap-3">
                  <h5 className="text-color3C3C3C text-sm font-medium w-20">{externalCookieCards.cols[3]}</h5>
                  <span
                    className="flex items-center gap-2 h-full"
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                  >
                    <CustomSwitch checked={hasAcceptedGoogleAnalytics} onChange={switchChangeHandler} />
                  </span>
                </div>
              </Fragment>
            ))}
          </div>
        </>,
      ],
    },
  ];

  return (
    <Layout>
      <H1 text="Cookies" />
      <p className="interFonts font-normal text-base w-full text-color707070 py-1 outline-none whitespace-pre-wrap pt-6">Wir schätzen Ihre Privatsphäre.</p>
      {pageContent.map((section, index) => (
        <div key={index} className={`${index === pageContent?.length - 1 ? "mb-16 mt-8" : "mt-8"} md:mt-12 space-y-4 xs:w-full sm:w-1/2`}>
          <H4 text={section.title} />
          {section.paragraphs.map((paragraph, index) => (
            <div key={index} className="space-y-10" style={{ color: themeColors.color707070 }}>
              {paragraph}
            </div>
          ))}
        </div>
      ))}
    </Layout>
  );
};

export default cookie;
