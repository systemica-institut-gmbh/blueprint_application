import Link from "next/link";

/**
 * FooterAuth component that displays footer content including links and contact information.
 *
 * @returns {JSX.Element} The rendered Footer component.
 */
const FooterAuth: React.FC = () => {
  return (
    <footer className="auth-footer py-8  interFonts overflow-hidden">
      <div className="wrap xl:pb-0 absolute xl:relative bottom-0 over w-full">
        <div className="footerContents flex flex-col items-start justify-between sm:flex-row md:justify-between xs:mt-6 sm:mt-0">
          {/* Footer Credits */}
          <p className="font-medium text-md sm:text-sm text-color3C3C3C xs:mb-4 sm:mb-0 xs:items-start sm:items-start xs:justify-start sm:justify-start">
            © {process?.env?.NEXT_PUBLIC_APP_NAME} Hausverwaltungsgesellschaft mbH. Alle Rechte vorbehalten.
          </p>

          {/* Links Section */}
          <div className="flex flex-col xs:items-start sm:items-start xs:justify-start sm:justify-start sm:flex-row xs:w-full sm:w-[50%]">
            <Link href="/n/Allgemeine-Geschaeftsbedingungen" className="text-color707070 hover:text-colorD91A32 text-md sm:text-sm xs:mr-0 sm:mr-6 text-left">
              Allgemeine Geschäftsbedingungen
            </Link>
            <Link href="/n/Impressum-und-Datenschutz" className="text-color707070 hover:text-colorD91A32 text-md sm:text-sm text-left">
              Impressum und Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterAuth;
