import { themeMessages as blueprintMessages } from "@blueprint/shared/constants/messages";

/**
 * Object containing CMS-specific messages to override or extend the existing theme messages.
 *
 * @constant
 * @type {Object}
 */
const cmsMessages = {
  InvalidJSON: "Dies sollte JSON sein",
  PngSVGImgAllowed: "Bitte laden Sie eine WEBP, SVG, PNG, JPEG oder JPG Datei mit einer Größe von weniger als 1 MB hoch.",
  URLExist: "URL existiert bereits",
  PageNotConfigured: "Alle Felder und Seitenkonfigurationen sollten korrekt sein",
  LinkValidation: "Bitte geben Sie eine gültige URL ein, ohne 'https://', 'http://' oder 'www.'.",
  PdfDocAllowed: "Bitte laden Sie eine PDF, DOC, DOCX Datei mit einer Größe von weniger als 2 MB hoch.",
  MaxFileSize1MB: "Die maximale Dateigröße sollte 1 MB betragen",
  MaxFileSize2MB: "Die maximale Dateigröße sollte 2 MB betragen",
  MaxFileSize5MB: "Die maximale Dateigröße sollte 5 MB betragen",
  PageNotFound: "Seite nicht gefunden",
  PageSavedSuccess: "Seite erfolgreich gespeichert",
  PageDeletedSuccess: "Seite erfolgreich gelöscht",
  InvalidTelefon: "Ungültiges Telefonnummer.",
  ValidLink: "Bitte geben Sie eine gültige URL ein, ohne 'https://' und 'http://'.",
};

/**
 * Merged object of theme messages, combining blueprint messages.
 * This allows you to extend or override existing messages with new values.
 *
 * To add or replace messages, define them in `cmsMessages` with the same key.
 * The `themeMessages` object will prioritize values in `cmsMessages` over those in `blueprintMessages`.
 *
 * @constant
 * @type {Object}
 */
export const themeMessages = { ...blueprintMessages, ...cmsMessages };
