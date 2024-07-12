// Importing blueprintMessages from the blueprint frontend messages file
import { themeMessages as blueprintMessages } from "../../blueprint/frontend/constants/messages";

// Define your custom messages here. You can override blueprintMessages by declaring the same key/name.
const customMessages = {
  // Example: Override 'PasswordStrong' message with a different value
  // PasswordStrong: "new message",
};

// Combine blueprintMessages and customMessages to create themeMessages
export const themeMessages = { ...blueprintMessages, ...customMessages };
