// Importing blueprintInputSizes from the blueprint frontend inputSizes file
import { themeFontSizes as blueprintInputSizes } from "../../blueprint/frontend/constants/fontSizes";

// Define your custom input sizes here. You can override blueprintInputSizes by declaring the same key/name.
const customSizes = {
  // Example: Override 'textAreaMaxRows' size with a different value
  // textAreaMaxRows: "8",
};

// Combine blueprintInputSizes and customSizes to create themeFontSizes
export const themeFontSizes = { ...blueprintInputSizes, ...customSizes };
