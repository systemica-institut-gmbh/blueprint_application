// Importing blueprintInputSizes from the blueprint frontend fontSizes file
import { themeInputSizes as blueprintInputSizes } from "../../blueprint/frontend/constants/inputSizes";

// Define your custom font sizes here. You can override blueprintInputSizes by declaring the same key/name.
const customSizes = {
  // Example: Override 'sm' size with a different value
  // textAreaMaxRows: "8",
};

// Combine blueprintInputSizes and customSizes to create themeFontSizes
export const themeInputSizes = { ...blueprintInputSizes, ...customSizes };
