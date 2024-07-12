// Importing blueprintColors from the blueprint frontend colorCodes file
import { themeColors as blueprintColors } from "../../blueprint/frontend/constants/colorCodes";

// Define your custom colors here. You can override blueprintColors by declaring the same key/name.
const customColors = {
  // Example: Override PrimaryBtnColor with white
  // PrimaryBtnColor: "#FFF",
};

// Combine blueprintColors and customColors to create themeColors
export const themeColors = { ...blueprintColors, ...customColors };
