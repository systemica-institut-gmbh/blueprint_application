"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { getCookie } from "cookies-next";
import CookieBoxComp from "@blueprint/frontend/components/cookie/cookieBox";
import axiosInstance from "@blueprint/frontend/utils/axiosInstance";
import { themeColors } from "constants/colorCodes";

const cookieConsentData = {
  title: "Cookie Consent",
  themeColor: themeColors.PrimaryBtnColor,
  userOptionsButtons: [
    { text: "Akzeptieren", id: "accept" },
    { text: "Ablehnen", id: "reject" },
    { text: "Verwalten", id: "manage" },
  ],
  footerLinks: [
    { text: "Cookieeinstellungen", href: "/manage-cookie" },
    {
      text: "Allgemeine Geschäftsbedingungen",
      href: "/n/Allgemeine-Geschaeftsbedingungen",
    },
    { text: "Impressum und Datenschutz", href: "/n/Impressum-und-Datenschutz" },
  ],
  textContent: (
    <>
      <p>
        Wir benötigen Ihre Zustimmung, bevor Sie unsere Website weiter besuchen
        können. Falls Sie unter 16 Jahre alt sind und Ihre Zustimmung zu
        freiwilligen Diensten geben möchten, müssen Sie Ihre
        Erziehungsberechtigten um Erlaubnis bitten.
      </p>
      <p>
        Wir verwenden Cookies und andere Technologien auf unserer Website.
        Einige von ihnen sind essenziell, während andere uns helfen, diese
        Website und Ihre Erfahrung zu verbessern. Personenbezogene Daten können
        verarbeitet werden (z. B. IP-Adressen), z. B. für personalisierte
        Anzeigen und Inhalte oder Anzeigen- und Inhaltsmessung. Weitere
        Informationen über die Verwendung Ihrer Daten finden Sie in unserer
        Datenschutzerklärung. Sie können Ihre Auswahl jederzeit unter
        Einstellungen widerrufen oder anpassen.
      </p>
      <p>
        Mit einem Klick auf Cookies akzeptieren, stimmen Sie der Verwendung
        aller Cookies zu.
      </p>
    </>
  ),
};

/**
 * CookieConsent component for displaying and managing cookie consent.
 *
 * @returns {JSX.Element} The rendered CookieConsent component.
 */

const CookieConsent: React.FC = (): JSX.Element => {
  const [isVisible, setIsVisible] = React.useState(false);
  const router = useRouter();
  // load the cookie box after a second
  React.useEffect(() => {
    const urlText = window.location.pathname;

    // Regular expression to match the paths
    const regex = /^\/app\//;

    if (
      urlText === "/manage-cookie" ||
      urlText === "/n/Allgemeine-Geschaeftsbedingungen" ||
      urlText === "/n/Impressum-und-Datenschutz" ||
      regex.test(urlText)
    ) {
      setIsVisible(false);
      return;
    }

    const checkCookieConsent = async () => {
      const cookieConsent = getCookie("cookieConsent");

      if (cookieConsent) {
        try {
          const parsedCookie = JSON.parse(cookieConsent);

          if (!parsedCookie || !parsedCookie.expiresAt) {
            console.log("Invalid cookie consent data.");
            setTimeout(() => setIsVisible(true), 1000); // Show box if data is invalid
            return;
          }

          const currentDate = new Date();
          const cookieExpirationDate = new Date(parsedCookie.expiresAt);

          if (isNaN(cookieExpirationDate.getTime())) {
            console.log("Cookie expiration date is invalid.");
            setTimeout(() => setIsVisible(true), 1000); // Show box if expiration date is invalid
            return;
          }

          if (currentDate > cookieExpirationDate) {
            console.log("Cookie has expired, resetting cookies.");
            // If the cookie is expired, delete all cookies
            await axiosInstance.post(
              "/cookie/set-necessary",
              {
                cookies: [
                  { name: "cookieConsent", value: null, maxAge: -1 },
                  { name: "jwtToken", value: null, maxAge: -1 },
                ],
              },
              { withCredentials: true }
            );

            setTimeout(() => setIsVisible(true), 1000); // Show box after 1 second
          } else {
            setIsVisible(false); // Hide cookie box if cookie is still valid
          }
        } catch (error) {
          console.log(
            "Error parsing cookie or invalid data structure:",
            error
          );
          setTimeout(() => setIsVisible(true), 1000); // Show box after 1 second
        }
      } else {
        setTimeout(() => setIsVisible(true), 1000); // Show box after 1 second if no cookie exists
      }
    };

    checkCookieConsent(); // Call the async function
  }, [router]);

  const onCookieAcceptance = async (buttonId: string) => {
    try {
      const expirationDays = parseInt(
        process.env.NEXT_PUBLIC_COOKIE_EXP || "60",
        10
      );
      const currentDate = new Date();
      const expiresAt = new Date(
        currentDate.getTime() + expirationDays * 24 * 60 * 60 * 1000
      ).toISOString(); // ISO format expiration

      if (buttonId === "accept") {
        // set necessary cookies, including expiration date
        await axiosInstance.post(
          "/cookie/set-necessary",
          {
            cookies: [
              {
                name: "cookieConsent",
                value: JSON.stringify({ consent: true, expiresAt }),
                maxAge: 60 * 60 * 24 * expirationDays, // Setting for 60 days
              },
            ],
          },
          { withCredentials: true }
        );
      } else if (buttonId === "reject") {
        // delete all cookies
        await axiosInstance.delete("/cookie/delete-all");
      } else if (buttonId === "manage") {
        // navigate to the cookie management page
        router.push("/manage-cookie");
      }

      setIsVisible(false);
    } catch (error) {
      console.log("Error in cookie acceptance:", error);
    }
  };

  return (
    <CookieBoxComp
      title={cookieConsentData.title}
      textContent={cookieConsentData.textContent}
      userOptionsButtons={cookieConsentData.userOptionsButtons}
      onCookieAcceptance={onCookieAcceptance}
      isVisible={isVisible}
      footerLinks={cookieConsentData.footerLinks}
      themeColor={cookieConsentData.themeColor}
    />
  );
};

export default CookieConsent;
