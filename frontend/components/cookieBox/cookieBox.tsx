import React from "react";
import { useRouter } from "next/router";
import { deleteCookie, hasCookie, setCookie } from "cookies-next";

import CookieBoxComp from "@blueprint/frontend/components/cookieBox/cookieBox";
import { themeColors } from "constants/colorCodes";
import axiosInstance from "@blueprint/frontend/utils/axiosInstance";

const cookieBoxData = {
  title: "Cookie Consent",
  themeColor: themeColors.PrimaryBtnColor,
  userOptionsButtons: [
    { text: "Akzeptieren", id: "accept" },
    { text: "Ablehnen", id: "reject" },
    { text: "Verwalten", id: "manage" },
  ],
  footerLinks: [
    { text: "Cookieeinstellungen", href: "/manage-cookie" },
    { text: "Allgemeine Geschäftsbedingungen", href: "/n/Allgemeine-Geschaeftsbedingungen" },
    { text: "Impressum und Datenschutz", href: "/n/Impressum-und-Datenschutz" },
  ],
  textContent: (
    <>
      <p>
        Wir benötigen Ihre Zustimmung, bevor Sie unsere Website weiter besuchen können. Falls Sie unter 16 Jahre alt
        sind und Ihre Zustimmung zu freiwilligen Diensten geben möchten, müssen Sie Ihre Erziehungsberechtigten um
        Erlaubnis bitten.
      </p>
      <p>
        Wir verwenden Cookies und andere Technologien auf unserer Website. Einige von ihnen sind essenziell, während
        andere uns helfen, diese Website und Ihre Erfahrung zu verbessern. Personenbezogene Daten können verarbeitet
        werden (z. B. IP-Adressen), z. B. für personalisierte Anzeigen und Inhalte oder Anzeigen- und Inhaltsmessung.
        Weitere Informationen über die Verwendung Ihrer Daten finden Sie in unserer Datenschutzerklärung. Sie können
        Ihre Auswahl jederzeit unter Einstellungen widerrufen oder anpassen.
      </p>
      <p>Mit einem Klick auf Cookies akzeptieren, stimmen Sie der Verwendung aller Cookies zu.</p>
    </>
  ),
};

/**
 * CookieBox component for displaying and managing cookie consent.
 *
 * @returns {JSX.Element} The rendered CookieBox component.
 */

const CookieBox: React.FC = (): JSX.Element => {
  const [isVisible, setIsVisible] = React.useState(false);
  const router = useRouter();
  // load the cookie box after a second
  React.useEffect(() => {
    const urlText = router.asPath;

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

    setTimeout(() => {
      setIsVisible(true);
    }, 1000);
  }, [router]);

  // cancel cookie box if user has already accepted cookies
  React.useEffect(() => {
    if (hasCookie("cookieConsent")) {
      setIsVisible(false);
    }
  }, [isVisible]);

  // called when a user selects an option
  const onCookieAcceptance = async (buttonId: string) => {
    try {
      const cookieExpirationDays = parseInt(process.env.NEXT_PUBLIC_COOKIE_EXP || "1");
      // Set cookie expiration to 1 hour (3600 seconds)
      const cookieExpirationSeconds = parseInt(process.env.NEXT_PUBLIC_JWT_EXPIRE_TIME || "3600"); // 1 hour in seconds
      const jwtToken = localStorage.getItem(`${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-token`);

      if (buttonId === "accept") {
        // Set necessary cookies client-side
        setCookie("cookieConsent", "true", { maxAge: 60 * 60 * 24 * cookieExpirationDays });

        // Save JWT token to a cookie
        if (jwtToken) {
          setCookie("jwtToken", jwtToken, {
            maxAge: cookieExpirationSeconds,
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
          });
        }
        // set necessary cookies
        await axiosInstance.post("/cookie/set-necessary", {
          cookies: [
            {
              name: "cookieConsent",
              value: "true",
              maxAge: 60 * 60 * 24 * cookieExpirationDays,
            },
            {
              name: "jwtToken",
              value: jwtToken,
              maxAge: cookieExpirationSeconds,
            },
          ],
        });
      } else if (buttonId === "reject") {
        setCookie("cookieConsent", "false", { maxAge: 60 * 60 * 24 * cookieExpirationDays });
        deleteCookie("jwtToken");
        // delete all cookies
        await axiosInstance.delete("/cookie/delete-all");
      } else if (buttonId === "manage") {
        // navigate to the cookie management page
        router.push("/manage-cookie");
      }

      setIsVisible(false);
    } catch (error) {
      console.error("Error in cookie acceptance:", error);
    }
  };

  return (
    <CookieBoxComp
      title={cookieBoxData.title}
      textContent={cookieBoxData.textContent}
      userOptionsButtons={cookieBoxData.userOptionsButtons}
      onCookieAcceptance={onCookieAcceptance}
      isVisible={isVisible}
      footerLinks={cookieBoxData.footerLinks}
      themeColor={cookieBoxData.themeColor}
    />
  );
};

export default CookieBox;
