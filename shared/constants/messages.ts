import { themeMessages as blueprintMessages } from "@shared/constants/messages";

/**
 * Object containing CMS-specific messages to override or extend the existing theme messages.
 *
 * @constant
 * @type {Object}
 * @property {string} InvalidJSON - Error message for invalid JSON input.
 */
const cmsMessages = {
  /* Error messages */
  InvalidJSON: "Dies sollte JSON sein",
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
