import { themeMessages as blueprintMessages } from "@shared/constants/messages";

/**
 * Object containing CMS-specific messages to override or extend the existing theme messages.
 *
 * @constant
 * @type {Object}
 */
const cmsMessages = {
  /* Error messages */
  InvalidJSON: "Dies sollte JSON sein",
  PngSVGImgAllowed: "Bitte laden Sie eine SVG, PNG, JPEG oder JPG Datei mit einer Größe von weniger als 1 MB hoch.",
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
