import { useContext, useEffect } from "react";
import { useRouter } from "next/router";
import { Layout } from "components/layout/layout";
import { ContactForm } from "@blueprint/frontend/components/contactForm/contactForm";
import { CMSContext } from "context/cms.context";
import H1 from "@blueprint/frontend/components/h1/h1";
import H3 from "@blueprint/frontend/components/h3/h3";
import H2 from "@blueprint/frontend/components/h2/h2";
import H4 from "@blueprint/frontend/components/h4/h4";

const Index = () => {
  const router = useRouter();
  const { state: CMSState } = useContext(CMSContext) || {
    state: { kontaktPage: null },
  };

  useEffect(() => {
    if (CMSState?.kontaktPage?.title === "" || CMSState?.kontaktPage?.bodyTxt === "") {
      return router.back();
    }
  }, [CMSState?.kontaktPage?.bodyTxt, CMSState?.kontaktPage?.title, router]);

  return (
    <Layout>
      <H1 text="Kontakt" className="xs:w-full sm:w-full md:w-full lg:w-1/3 xl:w-1/4 pb-10" />
      <H3 text="Wir freuen uns auf Ihre Kontaktaufnahme." className="sm:w-1/2 pb-12" />
      <H2 text={CMSState?.kontaktPage?.title || ""} className="sm:w-1/2 pb-8" />
      <H4 text={CMSState?.kontaktPage?.bodyTxt || ""} className="sm:w-1/2 text-color707070 font-normal leading-normal pb-4" />
      <div className="relative xs:w-full sm:w-full md:w-full lg:w-[50%] pt-0 mt-6">
        <ContactForm />
      </div>
    </Layout>
  );
};

export default Index;
