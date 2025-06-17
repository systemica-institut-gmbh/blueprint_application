"use client";

const blueprintColors = {
  // Primary button colors
  PrimaryBtnColor: "#2B86FC", // Main color for primary buttons
  PrimaryHoverBtnColor: "#1F6AD9", // Hover color for primary buttons
  PrimaryBtnTxtColor: "white", // Text color for primary buttons

  PrimaryColorSoft: "#5CAAF11A",

  // Disabled button colors
  DisabledPrimaryBtnColor: "#FAFAFA", // Main color for disabled primary buttons
  DisabledPrimaryBtnTxtColor: "#495057", // Text color for disabled primary buttons

  // Secondary button colors
  SecondaryBtnColor: "#EEE", // Background color for secondary buttons
  SecondaryHoverBtnColor: "#D9D9D9", // Hover color for secondary buttons
  SecondaryBtnTxtColor: "#3C3C3C", // Text color for secondary buttons

  // Disabled button colors
  DisabledSecondaryBtnColor: "#FAFAFA", // Main color for disabled secondary buttons
  DisabledSecondaryBtnTxtColor: "#495057", // Text color for disabled secondary buttons

  // Filled input colors
  FilledInputBorderBottomColor: "#2B86FC", // Bottom border color for filled inputs
  FilledInputInputLabelColor: "#3C3C3C", // Label color for filled inputs
  FilledInputBgColor: "#0000000f", // Background color for filled inputs

  // Additional button border colors
  AddMoreBtnBorder: "#D6D8DC", // Border color for 'Add More' button
  AddMoreBtnBorderHover: "#3C3C3C", // Hover border color for 'Add More' button

  // Active menu colors
  activeMenuBg: "#2B86FC", // Background color of sidebar active menu
  activeMenuTxt: "white", // Text color of sidebar active menu

  // General colors
  colorD91A32: "#2B86FC", // Primary color used throughout the application
  color3C3C3C: "#3C3C3C", // Secondary color used for larger text like sidebar titles and headers
  color707070: "#707070", // Body text color
  color0E0E0E: "#0E0E0E", // Color for bigger text like headings and titles
  colorD6D8DC: "#D6D8DC", // Border color used for buttons and table rows
  colorF3F3F3: "#F3F3F3", // Background color used in contact boxes, banners, and credentials
  color989898: "#989898", // Color used in picture subtitles and search autocomplete labels
  colorFBD6D8: "#FBD6D8", // Hover color for 'Remove' button
  colorF5F5F5: "#F5F5F5", // General background color
  color111B1D: "#111B1D", // Specific text color
  color0000DE: "#000000DE", // MUI dropdown textColor
  color28A745: "#28A745", // Password validation passes.
  colore5e7eb: "#e5e7eb",
  blinkingBulb: "#32d91a", // Used for blinking blub.

  // Calendar colors
  calendarPrimaryBg: "#4BA6D640", // Light transparent background color for primary events
  calendarPrimary: "#4BA6D6", // Solid color for primary events
  calendarSecondaryBg: "#9A60ED40", // Light transparent background color for secondary events
  calendarSecondary: "#9A60ED", // Solid color for secondary events
  calendarErrorBg: "#EB282F40", // Light transparent background color for error events (e.g., conflicts, invalid dates)
  calendarError: "#EB282F", // Solid color for error events
  calendarWarningBg: "#ECBD4740", // Light transparent background color for warning events (e.g., near deadlines)
  calendarWarning: "#ECBD47", // Solid color for warning events
  calendarInfoBg: "#F17F4740", // Light transparent background color for informational events
  calendarInfo: "#F17F47", // Solid color for informational events
  calendarSuccessBg: "#50C98340", // Light transparent background color for success events (e.g., scheduled successfully)
  calendarSuccess: "#50C983", // Solid color for success events

  /* Tooltip */
  tooltipBgColor: "#0E0E0E",
  tooltipTextColor: "#fff",
  // Add more colors as needed...
};

export const themeColors = { ...blueprintColors };
