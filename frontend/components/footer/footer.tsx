import Link from "next/link";

// Array for page links; can be dynamically populated
const pageLinks: { text: string; href: string }[] = [
  {
    text: "Aktuelles",
    href: "/aktuelles",
  },
];

/**
 * Footer component that displays footer content including links and contact information.
 *
 * @returns {JSX.Element} The rendered Footer component.
 */
const Footer: React.FC = () => {
  return (
    <footer className="footer py-8 sm:py-12 interFonts overflow-hidden">
      <div className="wrap">
        <div className="footerContents md:flex md:flex-wrap mb-10 items-start justify-between">
          {/* About Section */}
          <div>
            <p className="font-medium text-lg text-color3C3C3C mb-2">Über {process?.env?.NEXT_PUBLIC_APP_NAME}</p>
            <ul className="list-none footer-links">
              {pageLinks?.map((item, index) => {
                return (
                  <li className="mb-2" key={index}>
                    <Link href={item?.href} className="font-normal text-lg text-color707070 hover:text-colorD91A32">
                      {item?.text}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Administrative Section */}
          <div className="mt-8 md:mt-0">
            <p className="font-medium text-lg text-color3C3C3C mb-2">Administratives</p>
            <ul className="list-none footer-links">
              <li className="mb-2">
                <Link href="#" className="font-normal text-lg text-color707070 hover:text-colorD91A32">
                  Standorte
                </Link>
              </li>
              <li className="mb-2">
                <Link href="/n/Kontakt" className="font-normal text-lg text-color707070 hover:text-colorD91A32">
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          {/* Damage Report / Inquiry Section */}
          <div className="mt-8 md:mt-0">
            <p className="font-medium text-lg text-color3C3C3C mb-2">Schadensmeldung/ Anfrage</p>
            <ul className="list-none footer-links">
              <li className="mb-2">
                <Link
                  href={process.env.NODE_ENV === "production" ? "/n/Kontakt" : `/ticket`}
                  className="font-normal text-lg text-color707070 hover:text-colorD91A32 flex relative blinking-icon">
                  Ticket erstellen
                </Link>
              </li>
              <li className="mb-2">
                <Link href="/hilfe" className="font-normal text-lg text-color707070 hover:text-colorD91A32 flex relative">
                  Hilfe
                </Link>
              </li>
            </ul>
          </div>

          {/* Central Mailing Address Section */}
          <div className="mt-8 md:mt-0">
            <p className="font-medium text-lg text-color3C3C3C mb-2">Zentrale Postanschrift</p>
            <ul className="list-none footer-links">
              <li className="mb-2">
                <p className="font-normal text-lg text-color707070">{process?.env?.NEXT_PUBLIC_APP_NAME} Hausverwaltung</p>
                <p className="font-normal text-lg text-color707070">Matthiashofstr. 47-49</p>
                <p className="font-normal text-lg text-color707070">52064 Aachen</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="footerContents flex flex-col items-center justify-center sm:flex-row md:justify-between xs:mt-6 sm:mt-0">
          {/* Footer Credits */}
          <p className="font-medium text-sm text-color3C3C3C xs:mb-2 sm:mb-0 xs:items-start sm:items-center xs:justify-start sm:justify-center">
            © {process?.env?.NEXT_PUBLIC_APP_NAME} Hausverwaltungsgesellschaft mbH. Alle Rechte vorbehalten.
          </p>

          {/* Links Section */}
          <div className="flex flex-col xs:items-start sm:items-center xs:justify-start sm:justify-end sm:flex-row xs:w-full sm:w-[50%]">
            <Link
              href="/n/Allgemeine-Geschaeftsbedingungen"
              className="text-color707070 hover:text-colorD91A32 text-sm xs:mb-2 sm:mb-0 xs:mr-0 sm:mr-6 text-left">
              Allgemeine Geschäftsbedingungen
            </Link>
            <Link href="/n/Impressum-und-Datenschutz" className="text-color707070 hover:text-colorD91A32 text-sm text-left">
              Impressum und Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
