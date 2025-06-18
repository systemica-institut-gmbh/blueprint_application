"use client";

// Define fontSizes object with predefined font size values
const fontSizes = {
  sm: "14px", // Small size text
  base: "16px", // Base size text
  md: "16px", // Medium size text (same as base for example purposes)
  lg: "18px", // Large size text
  xl: "20px", // Extra large size text
  "2xl": "24px", // Double extra large size text
  "3xl": "30px", // Triple extra large size text
  "4xl": "36px", // Quadruple extra large size text
  C28: "28px", // Custom size 28px
  C32: "32px", // Custom size 32px
};

// Create themeFontSizes object by spreading fontSizes
export const themeFontSizes = { ...fontSizes };
