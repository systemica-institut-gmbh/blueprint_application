"use client";

import { useContext, useEffect } from "react";
import { useRouter } from "next/navigation";
import H1 from "@blueprint/frontend/components/h1/h1";
import H3 from "@blueprint/frontend/components/h3/h3";
import H2 from "@blueprint/frontend/components/h2/h2";
import H4 from "@blueprint/frontend/components/h4/h4";
import { ContactForm } from "@blueprint/frontend/components/contactForm/contactForm";
import { Layout } from "components/layout/layout";
import { CMSContext } from "context/cms.context";

/**
 * The Index component displays the contact page content, including
 * headers and a contact form. It retrieves and verifies data from
 * the CMS context and handles navigation if data is missing.
 *
 * @component
 * @returns {JSX.Element} The rendered Index component.
 */
const Index = () => {
  const router = useRouter();
  const { state: CMSState } = useContext(CMSContext) || {
    state: { kontaktPage: null },
  };

  /**
   * Checks if the required contact page data is present in the CMS context.
   * If the title or body text is empty, it navigates back to the previous page.
   */
  useEffect(() => {
    if (CMSState?.kontaktPage?.title === "" || CMSState?.kontaktPage?.bodyTxt === "") {
      return router.back();
    }
  }, [CMSState?.kontaktPage?.bodyTxt, CMSState?.kontaktPage?.title, router]);

  return (
    <Layout>
      <H1 text="Kontakt" className="xs:w-full sm:w-full md:w-full lg:w-1/3 xl:w-1/4 pb-4" />
      <div className="h-6"></div>
      <H3 text="Wir freuen uns auf Ihre Kontaktaufnahme." className="sm:w-1/2" />
      <div className="h-10"></div>
      <H2 text={CMSState?.kontaktPage?.title || ""} className="sm:w-1/2" />
      <div className="h-6"></div>
      <H4 text={CMSState?.kontaktPage?.bodyTxt || ""} className="sm:w-1/2 text-color707070 font-normal leading-normal" />
      <div className="h-4"></div>
      <div className="relative xs:w-full sm:w-full md:w-full lg:w-[50%] pt-0 mt-6">
        <ContactForm toEmail={CMSState?.kontaktPage?.email || ""} />
      </div>
    </Layout>
  );
};

export default Index;
