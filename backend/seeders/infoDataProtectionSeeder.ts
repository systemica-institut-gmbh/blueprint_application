import { themeMessages } from "@shared/constants";
import logger from "@blueprint/shared/utils/logging/logger";
import { Cms } from "@blueprint/shared/models/cms/cmsModel";
import { CmsKit } from "@blueprint/shared/models/cms/cmskitModel";

/**
 * Seeds the page into the database if it doesn't already exist.
 * @returns {Promise<void>} Promise indicating the completion of the seeding process.
 */
export const InfoDataProtectionSeeder = async (): Promise<void> => {
  try {
    const urlTxt = "Impressum-und-Datenschutz";
    const checkExist = await Cms.findOne({
      urlTxt: urlTxt,
      isDeleted: { $ne: 1 },
    });

    if (checkExist) {
      return;
    }

    // Create a new CMS page
    const createData = new Cms({
      indexPage: true,
      structuredData: null,
      metaTitle: "",
      metaDesc: "",
      metaKeywords: null,
      urlTxt: urlTxt,
      page: "Impressum und Datenschutz",
      picture: null,
      pageType: 1,
    });

    await createData.save();

    const cmsId = createData._id;

    // Delete all existing kits for the new CMS page
    await CmsKit.deleteMany({ cmsId });

    const cmsKit = [
      {
        component: "H1",
        componentArr: null,
        componentObj: { title: "Impressum und Datenschutz" },
      },
      {
        component: "H3",
        componentArr: null,
        componentObj: { title: "Informationen zum Datenschutz und Betreiber." },
      },
      {
        component: "bodyText",
        componentArr: null,
        componentObj: {
          title:
            "Sitz der Gesellschaft:\nVWED Hausverwaltung GmbH\nAm Werkerwald 6\n42579 Heiligenhaus\n\nPostalische Anschrift:\nVWED Hausverwaltung GmbH\nScanbox #09703\nEhrenbergstr. 16a\n10245 Berlin\n\n\nGeschäftsführung: Sven Fellenberg\nAmtsgericht Wuppertal, HRB 34682\nUSt-ID DE343497828",
        },
      },
      {
        component: "widget",
        componentArr: null,
        componentObj: {
          code: '<html>\n  <body>\n    <span style="color: #707070 !important; font-size: 18px !important; font-family: \'Inter Tight\', sans-serif; !important">\n      Website: \n    </span>\n    <a href="www.vwed.de" style="color: #2B86FC !important; font-size: 18px !important; font-family: \'Inter Tight\', sans-serif; !important; text-decoration: none !important;">\n      www.vwed.de\n    </a>\n<br>\n    <span style="color: #707070 !important; font-size: 18px !important; font-family: \'Inter Tight\', sans-serif; !important">\n      Email:\n    </span>\n    <a href="mailto:kontakt@vwed.de" style="color: #2B86FC !important; font-size: 18px !important; font-family: \'Inter Tight\', sans-serif; !important; text-decoration: none !important;">\n      kontakt@vwed.de\n    </a>\n  </body>\n</html>\n',
        },
      },
      {
        component: "spacer",
        componentArr: null,
        componentObj: { height: "25" },
      },
      {
        component: "H4",
        componentArr: null,
        componentObj: { title: "Haftung" },
      },
      {
        component: "bodyText",
        componentArr: null,
        componentObj: {
          title:
            "Alle Texte und Inhalte auf unserer Webpräsenz wurden gründlich und gewissenhaft geprüft. Dennoch übernehmen wir keine Gewährleistung oder Garantie auf Richtigkeit, Vollständigkeit und Aktualität der Angaben. Links zu Webseiten von Dritten werden als reine Serviceleistung bzw. als Hinweis dargeboten. Für alle verlinkten Inhalte sind die Anbieter der jeweiligen Webpräsenzen selbst verantwortlich.",
        },
      },
      {
        component: "spacer",
        componentArr: null,
        componentObj: { height: "25" },
      },
      {
        component: "H4",
        componentArr: null,
        componentObj: { title: "Urheber- und Nutzungsrechte" },
      },
      {
        component: "bodyText",
        componentArr: null,
        componentObj: {
          title:
            "Die Urheber- und alle anderen Rechte an Inhalten, Bildern, Fotos oder anderen Dateien auf der Website gehören ausschliesslich der VWED Hausverwaltungsgesellschaft mbH oder den speziell genannten Rechtsinhabern. Für die Reproduktion jeglicher Elemente ist die schriftliche Zustimmung der Urheberrechtsträger im Voraus einzuholen.",
        },
      },
      {
        component: "spacer",
        componentArr: null,
        componentObj: { height: "50" },
      },
      {
        component: "H2",
        componentArr: null,
        componentObj: { title: "Datenschutz" },
      },
      {
        component: "bodyText",
        componentArr: null,
        componentObj: {
          title:
            "Anfragen nehmen wir vorzugsweise per Email entgegen. Wenn Sie Fragen zum Datenschutz haben, schreiben Sie uns bitte eine E-Mail oder kontaktieren Sie uns unter den angegebenen Kontaktdaten.\n\nDiese Datenschutzerklärung bietet unseren Besuchern einen Überblick über die Verarbeitung Ihrer personenbezogenen Daten nach Artikel 4 Nr. 2 der Datenschutz-Grundverordnung (DGSVO) durch die VWED Hausverwaltungsgesellschaft mbH und die Ihnen nach den datenschutzrechtlichen Regelungen zustehenden Ansprüche und Rechte.\n\nSoweit möglich verwenden wir eine geschlechterneutrale Sprache. Falls dies nicht möglich ist oder sinnvoll erscheint, verwenden wir die weibliche und männliche Form. Es ist unser Anliegen, dass alle Texte verständlich und flüssig lesbar sind, daher bleibt eine geschlechterneutrale Sprache ein wachsender Prozess.\n",
        },
      },
      {
        component: "H4",
        componentArr: null,
        componentObj: { title: "Geltungsbereich und allgemeine Hinweise" },
      },
      {
        component: "bodyText",
        componentArr: null,
        componentObj: {
          title:
            'Diese Datenschutzerklärung gilt für das gesamte Webangebot der VWED Hausverwaltungsgesellschaft mbH ("vwed", "wir", "uns"). Falls für von uns angebotene Leistungen weitere Datenschutzerklärungen oder -informationen bestehen, werden Sie auf diese separat hingewiesen. \n\nIm Rahmen unseres Leistungsangebots erheben und verarbeiten wir personenbezogene Daten, beispielsweise bei dem Besuch unserer Website ab dem ersten Kontakt mit Ihnen als Besucher, für die Dauer Ihres Besuchs und mitunter auch darüber hinaus, beispielsweise bei einer Kontaktaufnahme.\n\nUm unseren vertraglichen und administrativen Pflichten nachzukommen, verarbeiten wir Ihre personenbezogenen Daten als Datenverantwortlicher, d. h. wir bestimmen den Zweck und die Art und Weise, wie Ihre personenbezogenen Daten verwendet und verarbeitet werden.\n\nWir respektieren Ihre Privatsphäre und setzen die Anforderungen der Datenschutz-Grundverordnung oder anderer geltender Bestimmungen mit großer Sorgfalt um. In der folgenden Datenschutzerklärung erläutern wir Ihnen, welche Daten erhoben werden und wieso dies geschieht.\n\nWir möchten zusätzlich darauf hinweisen, dass die Datenübertragung im Internet (beispielsweise bei der Kommunikation via Email) Sicherheitslücken aufweisen kann. Ein lückenloser Schutz Ihrer Daten vor dem Zugriff Dritter ist unmöglich.',
        },
      },
      {
        component: "list",
        componentArr: [
          {
            listItem:
              "Personenbezogene Daten sind alle Informationen über eine identifizierte oder identifizierbare Person. Nennenswerte Beispiele für personenbezogene Daten sind Gesundheitsdaten, berufliche Aufzeichnungen wie Fachwissen oder Qualifikationen, berufliche Position, Bildungshintergrund, Geolokalisierung einer Person und Anmeldedaten.\n",
          },
          {
            listItem:
              "Betroffene Person ist eine Person, deren personenbezogene Daten verarbeitet werden.\n",
          },
          {
            listItem:
              "Datenverantwortlicher ist die Stelle, die für die Verarbeitung personenbezogener Daten verantwortlich ist und die die Zwecke und Mittel der Verarbeitungstätigkeiten bestimmt.",
          },
          {
            listItem:
              "Auftragsdatenverarbeiter sind Stelle(n), die personenbezogene Daten im Auftrag des Verantwortlichen verarbeitet.",
          },
          {
            listItem:
              "Datenverarbeitung ist ein (teil-)automatisierter oder manueller Vorgang der im Zusammenhang mit personenbezogenen Daten geschieht, beispielsweise die Nutzung, Offenlegung durch Übermittlung, Verbreitung oder anderweitiges Zurverfügungstellen, Abgleich oder Kombination, Einschränkung oder Löschung dieser.",
          },
          {
            listItem:
              "Aufsichtsbehörde ist die offizielle Stelle, die für die Anwendung des Datenschutzrechts in dem Land, in dem wir tätig sind, zuständig ist. Es handelt sich um die Stelle, die Beschwerden bearbeitet, die von einer betroffenen Person oder einer Einrichtung, Organisation oder Vereinigung eingereicht werden.",
          },
        ],
        componentObj: null,
      },
      {
        component: "H4",
        componentArr: null,
        componentObj: {
          title:
            "Datenkategorien und Übersicht relevanter personenbezogener Daten",
        },
      },
      {
        component: "bodyText",
        componentArr: null,
        componentObj: {
          title:
            "Wir erheben Ihre personenbezogenen Daten hauptsächlich direkt durch Sie. Sie geben Ihre personenbezogenen Daten beispielsweise bei der Erstellung Ihres Benutzerkontos oder einer Veranstaltungsbuchung in unsere Systeme ein. \n\nDarüber hinaus können wir weitere personenbezogenen Daten über Sie im Rahmen der Kontaktaufnahme, beispielsweise durch eine Email oder von Dritten erhalten.\n\nIm Rahmen unserer Geschäftsbeziehung erheben und verarbeiten wir beispielsweise die folgenden Informationen. Bitte beachten Sie, dass diese Liste nicht vollständig ist und in besonderen Situationen weitere Kategorien personenbezogener Daten erhoben werden können.\n",
        },
      },
      {
        component: "list",
        componentArr: [
          {
            listItem:
              "Relevante personenbezogene Daten im Rahmen einer Kontaktanbahnung können sein: Persönliche Daten wie Anrede, Titel, Vor- und Zuname, Adresse, Emailadresse und Telefonnummer, sowie alle weiteren persönlichen Angaben die Sie mit uns teilen\n",
          },
          {
            listItem:
              "Relevante personenbezogene Daten im Rahmen einer Infoveranstaltungsanmeldung und -teilnahme können sein: Persönliche Daten wie Vor- und Zuname, Emailadresse, Hochschulstandort und alle weiteren persönlichen Angaben, die Sie mit uns teilen\n",
          },
          {
            listItem:
              "Relevante personenbezogene Daten im Rahmen einer Workshop- und Curriculumsanmeldung sowie  -teilnahme können sein: Persönliche Daten wie Vor- und Zuname, Geburtdatum, Emailadresse, Straße, Hausnummer, Postleitzahl, Ort und Land; Kontaktdaten wie Mobiltelefon und Festnetz\n",
          },
          {
            listItem:
              "Relevante personenbezogene Daten im Bewerbungsprozess können sein: Persönliche Daten wie Vor- und Zuname, Geburtdatum, Emailadresse, Straße, Hausnummer, Postleitzahl, Ort, Land, Studiengang und Universität; Kontaktdaten wie Mobiltelefon und Festnetz\n",
          },
          {
            listItem:
              "Relevante personenbezogene Daten im Rahmen des Websitebesuchs können sein: Kommunikationsdaten wie Browsertyp, Browserversion, Betriebssystem, Referrer-URL, Hostname des zugreifenden Rechners, Uhrzeit der Serveranfrage und IP-Adresse\n",
          },
          {
            listItem:
              "Relevante personenbezogene Daten im Rahmen der vwed-Plattform können sein: Persönliche Daten wie Geschlecht, Vor- und Zuname, Geburtdatum, Emailadresse, Straße, Hausnummer, Postleitzahl, Ort und Land; Kontaktdaten wie Telefon; Finanzdaten wie Kreditinstitut, IBAN und BIC\n",
          },
          {
            listItem:
              "Relevante personenbezogenen Daten im Rahmen des Zahlungsverkehrs können sein: Persönliche Daten wie Geschlecht, Vor- und Zuname, Geburtdatum, Emailadresse, Straße, Hausnummer, Postleitzahl, Ort und Land sowie alle persönlichen Angaben, die Sie mit uns teilen; Rechnungsdaten wie Paypal-Emailadresse, Kreditkarteninformationen und generelle Rechnungsangaben\n",
          },
        ],
        componentObj: null,
      },
      {
        component: "H4",
        componentArr: null,
        componentObj: {
          title: "Zweck und rechtliche Grundlagen der Datenverarbeitung ",
        },
      },
      {
        component: "bodyText",
        componentArr: null,
        componentObj: {
          title:
            "Entsprechend der DSGVO sollen personenbezogene Daten nur dann erhoben werden, wenn sie zweckgebunden sind und die Verarbeitung auf den Zweck beschränkt ist, für den sie erhoben wurden. \nIm Rahmen unserer Geschäftsbeziehung können Ihre personenbezogenen Daten für die folgenden Kategorien von Zwecken verarbeitet werden:\n",
        },
      },
      {
        component: "list",
        componentArr: [
          {
            listItem:
              "Erfüllung unserer gesetzlichen Verpflichtungen: Wir geben Ihre personenbezogenen Daten weiter, wenn wir gesetzlich dazu verpflichtet sind, beispielsweise als Reaktion auf einen Gerichtsbeschluss oder ein Gerichtsverfahren;",
          },
          {
            listItem:
              "Schutz unserer Rechte und die Anderer: Wir geben Ihre personenbezogenen Daten weiter, um unsere gesetzlichen Rechte zu begründen, zu schützen oder auszuüben oder um uns gegen gesetzliche Ansprüche oder Forderungen zu verteidigen oder um Anforderungen des zwingend anwendbaren Rechts nachzukommen.",
          },
          {
            listItem:
              "Benutzerkontoerstellung und -verwaltung: Verarbeitung personenbezogener Daten zur Registrierung neuer Nutzer, Authentifizierung von Benutzern bei der Anmeldung, Verwaltung von Benutzerprofilen und Bereitstellung von personalisierten Inhalten.",
          },
          {
            listItem:
              "Bereitstellung von Diensten und Inhalten: Verarbeitung von Daten, um den Benutzern den Zugang zu Kursen, Lernmaterialien, Diskussionsforen, Bewertungen und anderen Funktionen der Plattform zu ermöglichen",
          },
          {
            listItem:
              "Kommunikation und Support: Verarbeitung von Kontaktdaten und Kommunikationsinhalten, um Benutzeranfragen zu beantworten, technischen Support zu bieten und über Änderungen, Aktualisierungen oder Angebote zu informieren.",
          },
          {
            listItem:
              "Zahlungsabwicklung und Verwaltung: Verarbeitung von Zahlungsinformationen, Rechnungsdaten und Transaktionshistorie zur Abwicklung von Käufen und Rückerstattungen sowie zur Erfüllung gesetzlicher Anforderungen.",
          },
          {
            listItem:
              "Analyse und Verbesserung der Plattform: Verwendung von Nutzungsdaten, wie z. B. besuchte Seiten, Verweildauer, Klickverhalten und technische Daten (z. B. IP-Adresse, Browser-Typ), um die Plattform und deren Angebote zu optimieren und personalisieren.",
          },
          {
            listItem:
              "Marketing und Werbung: Verwendung von Benutzerdaten zur gezielten Anzeige von Werbung und Marketingmaterialien, sowohl auf der Plattform selbst als auch auf externen Websites und sozialen Medien.",
          },
          {
            listItem:
              "Sicherheit und Betrugsprävention: Verarbeitung von Daten zur Aufrechterhaltung der Sicherheit der Plattform, zum Schutz vor unberechtigtem Zugriff, Missbrauch und Betrug.",
          },
        ],
        componentObj: null,
      },
      {
        component: "H4",
        componentArr: null,
        componentObj: { title: "Weitergehende Datenschutzinformationen" },
      },
      {
        component: "bodyText",
        componentArr: null,
        componentObj: {
          title:
            "Der Provider unserer Plattformen erhebt und speichert automatisiert Informationen, die Ihr Browser automatisch übermittelt. \n\nEmpfänger Ihrer Daten sind alle Internen Stellen, die an technischen Organisation beteiligt sind, dies betrifft insbesondere unsere Mitarbeiter:innen in der Organisation und IT-Administrator:innen. \nDer externe Auftragtragsdatenverarbeiter ist die Hetzner Online GmbH, Industriestr. 25, 91710 Gunzenhausen, E-Mail: info@hetzner.com, Website: www.hetzner.com gemäß Artikel 28 DSGVO, (Verarbeitung oder Nutzung personenbezogener Daten im Auftrag).\n\nDie Daten bleiben in der Regel temporär gespeichert, solange dies für die den Plattformbersuch erforderlich ist. Eine Zusammenführung dieser Daten mit anderen Datenquellen wird nicht vorgenommen.\n\nGrundlage für die Datenverarbeitung ist Artikel 6 Absatz 1 b) DSGVO, welcher die Verarbeitung von Daten zur Erfüllung eines Vertrags oder vorvertraglicher Maßnahmen gestattet.\n",
        },
      },
      {
        component: "bodyText",
        componentArr: null,
        componentObj: {
          title:
            "Wenn Sie uns über ein Kontaktformular oder per Email Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung Ihrer Anfrage und für den Fall von Anschlussfragen gespeichert.\n\nEmpfänger Ihrer Daten sind abhängig vom Postfach alle Internen Stellen, die mit der Betreuung des Postfaches beauftragt sind, dies betrifft insbesondere unsere Mitarbeiter:innen in der Organisation, Behandler:innen und IT-Administratoren.\n\nDie Daten bleiben gespeichert, solange dies für die Durchführung der Kommunikation oder unseren daraus hervorgehenden Pflichten erforderlich ist. Alle personengebundenen Daten der elektronischen Kommunikation werden soweit möglich auf Anfrage hin gelöscht, falls dem keine gesetzlichen Aufbewahrungspflichten entgegenstehen. Die Aufbewahrungsfrist der verarbeiteten Daten beträgt 30 Jahre.\n\nDie Verarbeitung der in das Kontaktformular eingegebenen oder per Email übermittelten Daten erfolgt ausschließlich auf Grundlage von Artikel 6 Absatz 1 b) DSGVO, der die Verarbeitung von Daten zur Erfüllung eines Vertrags oder vorvertraglicher Maßnahmen gestattet.\n",
        },
      },
      {
        component: "bodyText",
        componentArr: null,
        componentObj: {
          title:
            "Wenn Sie sich bei uns bewerben, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung Ihrer Anfrage und für den Fall von Anschlussfragen für den gesamten Bewerbungsprozess gespeichert.\n\nEmpfänger Ihrer Daten sind abhängig vom Postfach alle Internen Stellen, die mit der Betreuung des Postfaches beauftragt sind.\n\nAlle personengebundenen Daten der elektronischen Kommunikation werden, in der Regel aufbewahrt, beispielsweise um Ihnen eine vereinfachte Bewerbung zu einem späteren Zeitpunkt zu ermöglichen. Selbstverständlich können Sie jederzeit deren Löschung verlangen.\n\nDie Verarbeitung der in das Kontaktformular eingegebenen oder per Email übermittelten Daten erfolgt ausschließlich auf Grundlage von Artikel 6 Absatz 1 b) DSGVO, der die Verarbeitung von Daten zur Erfüllung eines Vertrags oder vorvertraglicher Maßnahmen gestattet.\n",
        },
      },
      {
        component: "bodyText",
        componentArr: null,
        componentObj: {
          title:
            "Wir erheben, verarbeiten und nutzen personenbezogene Daten nur, soweit sie für die Begründung, inhaltliche Ausgestaltung oder Änderung des Rechtsverhältnisses erforderlich sind (Bestandsdaten). Dies erfolgt auf Grundlage von Artikel 6 Absatz 1 b) DSGVO, der die Verarbeitung von Daten zur Erfüllung eines Vertrags oder vorvertraglicher Maßnahmen gestattet. Personenbezogene Daten über die Inanspruchnahme unserer Plattform (Nutzungsdaten) erheben, verarbeiten und nutzen wir nur, soweit dies erforderlich ist, um Ihnen die Inanspruchnahme des Dienstes zu ermöglichen oder abzurechnen.\n\nEmpfänger Ihrer Daten sind alle Internen Stellen, die direkt oder indirekt beteiligt sind, dies betrifft insbesondere unsere Mitarbeiter:innen in der Organisation, unsere Buchhaltung, externe Betreuer:innen und IT-Administrator:innen. \n",
        },
      },
      {
        component: "H4",
        componentArr: null,
        componentObj: {
          title: "Vertragsschluss für Dienstleistungen und digitale Inhalte",
        },
      },
      {
        component: "bodyText",
        componentArr: null,
        componentObj: {
          title:
            "Wir übermitteln personenbezogene Daten an Dritte nur dann, wenn dies im Rahmen der Vertragsabwicklung notwendig ist, etwa an das mit der Zahlungsabwicklung beauftragte Kreditinstitut oder den Zahlungsdienstleister, beispielsweise Visa, MasterCard oder Paypal. Eine weitergehende Übermittlung der Daten erfolgt nicht beziehungsweise nur dann, wenn Sie dieser Übermittlung ausdrücklich zugestimmt haben. Eine Weitergabe Ihrer Daten an Dritte ohne Ihre ausdrückliche Einwilligung, etwa zu Zwecken der Werbung, erfolgt nicht.\n\nGrundlage für die Datenverarbeitung ist Artikel 6 Absatz 1 b) DSGVO, der die Datenverarbeitung zur Erfüllung eines Vertrags oder vorvertraglicher Maßnahmen gestattet.\n",
        },
      },
      {
        component: "H4",
        componentArr: null,
        componentObj: { title: "Allgemeine Informationen zu Cookies" },
      },
      {
        component: "bodyText",
        componentArr: null,
        componentObj: {
          title:
            "Cookies sind kleine Textdateien, die auf Ihrem Rechner abgelegt werden und die Ihr Browser speichert. Cookies können dazu verwendet werden unser Angebot nutzerfreundlicher, effektiver und sicherer zu machen. Beispielsweise indem Sie sich nicht mehrmals einloggen müssen.\n\nDie meisten der von uns verwendeten Cookies sind so genannte “Session-Cookies” und werden im Fall unserer Website im Anschluss an Ihren Besuch automatisch gelöscht. Andere Cookies bleiben auf Ihrem Endgerät gespeichert bis Sie diese löschen. Diese Cookies ermöglichen es uns, Ihren Browser beim nächsten Besuch wiederzuerkennen.\n\nSie können Ihren Browser so einstellen, dass Sie über das Setzen von Cookies informiert werden und Cookies nur im Einzelfall erlauben, die Annahme von Cookies für bestimmte Fälle oder auch generell ausschließen sowie das automatische Löschen von Cookies beim Schliessen des Browsers aktivieren.\n",
        },
      },
      {
        component: "H4",
        componentArr: null,
        componentObj: { title: "Google Analytics" },
      },
      {
        component: "bodyText",
        componentArr: null,
        componentObj: {
          title:
            "Unsere Plattform kann auch Cookies von Google Analytics nutzen. Google Analytics ist ein Angebot von Google Ireland Limited, Google Building Gordon House, 4 Barrow St, Grand Canal Dock, Dublin 4, D04 V4X7, Irland.\n\nDie Google Analytics verwendeten Cookies sowie die durch diese erzeugten Informationen über Ihre Benutzung unserer Webangebote werden in der Regel an einen Server von Google in den USA übertragen und dort gespeichert.\nDie Daten bleiben in der Regel längstens für 2 Jahre seit Ihrem letzten Besuch gespeichert.\n\nDie Speicherung von Cookies von Google Analytics erfolgt auf Grundlage von Artikel 6 Artikel 1 f) DSGVO, da wir ein berechtigtes Interesse an der Analyse Ihres Verhaltens auf unseren Webangeboten haben, um diese zu optimieren.\n\nIP Anonymisierung\nAuf unseren Webangeboten verwenden wir die Funktion IP Anonymisierung. Dadurch wird Ihre IP-Adresse von Google innerhalb von Mitgliedstaaten der Europäischen Union oder in anderen Vertragsstaaten des Abkommens über den Europäischen Wirtschaftsraum vor der Übermittlung in die USA gekürzt. Nur in Ausnahmefällen wird die volle IP-Adresse an einen Server von Google in den USA übertragen und dort gekürzt. In unserem Auftrag wird Google diese Informationen benutzen, um Ihre Nutzung unserer Webangebote auszuwerten, beispielsweise um Reports über die Websiteaktivitäten zusammenzustellen und um weitere mit der Websitenutzung und der Internetnutzung verbundene Dienstleistungen gegenüber uns zu erbringen. Die im Rahmen von Google Analytics von Ihrem Browser übermittelte IP-Adresse wird nicht mit anderen Daten von Google zusammengeführt.\n\nBrowser Plugin\nSie können die Speicherung der Cookies durch eine entsprechende Einstellung Ihrer Browser-Software verhindern; wir weisen Sie jedoch darauf hin, dass Sie in diesem Fall gegebenenfalls nicht sämtliche Funktionen unserer Webangebote vollumfänglich nutzen können. Sie können darüber hinaus die Erfassung der durch den Cookie erzeugten und auf Ihre Nutzung unserer Webangebote bezogenen Daten (inkl. Ihrer IP-Adresse) an Google sowie die Verarbeitung dieser Daten durch Google verhindern, indem Sie das unter dem folgenden Link verfügbare Browser-Plugin herunterladen und installieren:\nhttps://tools.google.com/dlpage/gaoptout?hl=de.\n\nDemografische Merkmale bei Google Analytics\nUnsere Webangebote nutzen die “demografische Merkmale”-Funktion von Google Analytics. Dadurch können Berichte erstellt werden, die Aussagen zu Alter, Geschlecht und Interessen der Seitenbesucher enthalten. Diese Daten stammen aus interessenbezogener Werbung von Google sowie aus Besucherdaten von Drittanbietern. Diese Daten können keiner bestimmten Person zugeordnet werden. Sie können diese Funktion jederzeit über die Anzeigeneinstellungen in Ihrem Google-Konto deaktivieren oder die Erfassung Ihrer Daten durch Google Analytics wie im Punkt “Widerspruch gegen Datenerfassung” dargestellt generell untersagen\n",
        },
      },
      {
        component: "H4",
        componentArr: null,
        componentObj: { title: "Google Tag Manager" },
      },
      {
        component: "bodyText",
        componentArr: null,
        componentObj: {
          title:
            "Unsere Webangebote verwenden den Google Tag Manager.\n\nMit dem Google Tag Manager können sogenannte Tags für Websiten über eine Oberfläche verwaltet werden. Der Google Tool Manager implementiert lediglich Tags. In anderen Worten: es werden keine Cookies eingesetzt und es werden keine personenbezogenen Daten erfasst. Der Google Tool Manager löst andere Tags aus, die wiederum gegebenenfalls Daten erfassen. Der Google Tag Manager greift jedoch nicht auf diese Daten zu. Wurde auf Domain- oder Cookie-Ebene eine Deaktivierung vorgenommen, so bleibt sie für alle Tracking-Tags bestehen, insofern diese mit dem Google Tag Manager implementiert werden.\n",
        },
      },
      {
        component: "H4",
        componentArr: null,
        componentObj: {
          title: "Allgemeine Hinweise zur Dauer der Datenaufbewahrung",
        },
      },
      {
        component: "bodyText",
        componentArr: null,
        componentObj: {
          title:
            "Wir bewahren Ihre personenbezogenen Daten so lange auf, wie dies zum Zweck der Datenverarbeitung erforderlich ist. Für einige Aktivitäten ist zudem gesetzlich vorgeschrieben, die Daten für einen bestimmten Aufbewahrungszeitraum aufzubewahren. Wir sind beispielsweise verpflichtet, Abrechnungsdaten 10 Jahre lang aufzubewahren.",
        },
      },
      {
        component: "H4",
        componentArr: null,
        componentObj: {
          title:
            "Allgemeine Hinweise zu den Empfänger:innen Ihrer personenbezogenen Daten",
        },
      },
      {
        component: "bodyText",
        componentArr: null,
        componentObj: {
          title:
            "Der Zugriff auf Ihre Daten ist auf autorisierte und qualifizierte Personen beschränkt.\n\nWir geben Ihre personenbezogenen Daten nicht weiter, außer wenn dies für die Durchführung des Vertrages sowie zur Erfüllung gesetzlicher Verpflichtungen erforderlich ist. Zur Erfüllung der oben beschriebenen Zwecke können wir einige Ihrer personenbezogenen Daten an Dritte wie Zahlungsdienstleister, Drittanbieter von Software, beispielsweise für die Buchhaltung oder auch öffentliche Einrichtungen und Behörden weitergeben.\n\nWir achten darauf, die Vertraulichkeit Ihrer personenbezogenen Daten zu gewährleisten. Aus diesem Grund haben diese Auftragsverarbeiter nur begrenzten Zugriff auf Ihre Daten und sollten diese nur für den Zweck ihrer Aufgabe verarbeiten. \n",
        },
      },
      {
        component: "H4",
        componentArr: null,
        componentObj: { title: "Ihre Betroffenenrechte" },
      },
      {
        component: "bodyText",
        componentArr: null,
        componentObj: {
          title:
            "Unter den angegebenen Kontaktdaten können Sie uns gegenüber jederzeit die folgenden Rechte ausüben.\n\nWiderspruch gegen die Verarbeitung Ihrer Daten\nWenn wir Ihre personengebundenen Daten für unsere berechtigten Interessen verarbeiten, können Sie jederzeit Widerspruch einlegen. Wir werden Ihre Anfrage prüfen und wenn für uns keine zwingenden Interessen bestehen, die Daten weiter zu verarbeiten, werden wir die Verarbeitung für diese Zwecke einstellen. Wenn wir der Ansicht sind, dass unsere zwingenden Interessen Ihr Recht auf Datenschutz überwiegen, werden wir Sie darüber aufklären. Sie haben jederzeit das Recht, unserer Verwendung Ihrer Daten für Marketingzwecke zu widersprechen.\n\nAuskunft über Ihre gespeicherten Daten und deren Verarbeitung\nSie haben das Recht zu erfahren, welche personenbezogenen Daten wir über Sie verarbeiten. Als solches können Sie die Offenlegung der von der Verarbeitung betroffenen Daten und eine Kopie der verarbeiteten Informationen erhalten.\n\nBerichtigung unrichtiger personenbezogener Daten\nDas Recht, Ihre Informationen zu überprüfen und deren Berichtigung zu verlangen.\nWenn Sie feststellen, dass wir ungenaue oder veraltete Informationen verarbeiten, können Sie die Richtigkeit Ihrer Informationen überprüfen und/oder verlangen, dass sie aktualisiert oder korrigiert werden, sofern dies möglich ist.\n\nEinschränkung der Datenverarbeitung, sofern Ihre Daten aufgrund gesetzlicher Pflichten noch nicht gelöscht werden dürfen\nWenn Sie die Richtigkeit Ihrer Daten bestreiten, glauben, dass wir sie unrechtmäßig verarbeiten, oder Sie der Verarbeitung widersprechen möchten, haben Sie das Recht, zur vorübergehenden Forderung der Einstellung der Datenverarbeitung, um zu überprüfen, ob diese konsistent war. Dies wird als Einschränkung der Verarbeitung bezeichnet. Wir verwenden Ihre Daten nicht mehr, bis wir Ihnen den Nachweis der rechtmäßigen Verarbeitung erbringen können.\n\nLöschung Ihrer personenbezogenen Daten.\nWenn wir nicht verpflichtet sind, die Daten zur Einhaltung gesetzlicher Vorschriften aufzubewahren, und Ihre Daten nicht im Rahmen eines aktiven Vertrags oder Anspruchs benötigt werden, werden wir Ihre Daten auf Ihre Anfrage hin entfernen.\n\nDatenübertragbarkeit, sofern Sie in die Datenverarbeitung eingewilligt haben oder einen Vertrag mit uns abgeschlossen haben\nWenn wir Ihre personenbezogenen Daten auf der Rechtsgrundlage einer von Ihnen erteilten Einwilligung oder aufgrund der Notwendigkeit zur Vertragserfüllung verarbeiten, können wir Ihre Daten auf Ihren Wunsch hin Ihnen oder einer Organisation Ihrer Wahl zur Verfügung stellen.\n\nIhre Einwilligung widerrufen.\nWenn die Verarbeitung auf Ihrer Einwilligung beruht, können Sie Ihre Einwilligung jederzeit widerrufen. Der Widerruf der Einwilligung berührt nicht die Gültigkeit unserer vorherigen Verarbeitung Ihrer personenbezogenen Daten gemäß DSGVO Art. 7.3.\n\nWir sind verpflichtet innerhalb eines Monats auf Ihre Anfrage zu antworten, es sei denn, Ihre Anfrage ist komplex, für diesen Fall können wir die Bearbeitung Ihrer auf bis zu drei Monate verlängern. Sollte dies erforderlich sein, teilen wir Ihnen den Grund selbstverständlich mit.\nFalls Sie der Meinung sind, dass unsere Verwendung personenbezogener Daten Ihre Rechte verletzt, falls Sie mit einer Antwort, die Sie erhalten haben, unzufrieden sind oder wenn wir nicht innerhalb eines Monats geantwortet haben, haben Sie das Recht, eine Beschwerde bei der zuständigen Datenschutzbehörde einzureichen.\nVerfügbare Behörden in Europa finden Sie hier:\nhttps://edpb.europa.eu/about-edpb/board/members_en\n",
        },
      },
      {
        component: "H4",
        componentArr: null,
        componentObj: { title: "Änderung unserer Datenschutzbestimmungen" },
      },
      {
        component: "bodyText",
        componentArr: null,
        componentObj: {
          title:
            "Diese Datenschutzerklärung kann unter Berücksichtigung der Entwicklung unserer Prozesse, des geltenden Rechts oder offizieller Richtlinien zum Datenschutz überprüft, ergänzt oder korrigiert werden. Wir werden Sie nur proaktiv über wichtige relevante Änderungen informieren. Es gilt immer die jeweils aktuelle Fassung unserer Datenschutzerklärung.",
        },
      },
    ];

    if (cmsKit.length > 0) {
      await Promise.all(
        cmsKit.map(async (itemKit, i: number) => {
          const kitData = new CmsKit({
            cms: cmsId,
            componentName: itemKit.component,
            componentArr: JSON.stringify(itemKit.componentArr) || null,
            componentObj: JSON.stringify(itemKit.componentObj) || null,
            position: i + 1,
          });

          return kitData.save();
        })
      );
    }

    logger.info("Information and data protection page created");
  } catch (error) {
    logger.error(`Error creating home page: ${error}`);
    logger.error(themeMessages.InternalServerError);
  }
};
