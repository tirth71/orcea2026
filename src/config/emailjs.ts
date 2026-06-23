/**
 * EmailJS configuration.
 * Replace these three values with your real keys from https://dashboard.emailjs.com
 * (Service ID → Email Services, Template ID → Email Templates, Public Key → Account → API Keys).
 * These are publishable identifiers and safe to ship in client code.
 */
export const EMAILJS_CONFIG = {
  SERVICE_ID: "YOUR_SERVICE_ID",
  TEMPLATE_ID: "YOUR_TEMPLATE_ID",
  PUBLIC_KEY: "YOUR_PUBLIC_KEY",
} as const;

export const isEmailJsConfigured = () =>
  !EMAILJS_CONFIG.SERVICE_ID.startsWith("YOUR_") &&
  !EMAILJS_CONFIG.TEMPLATE_ID.startsWith("YOUR_") &&
  !EMAILJS_CONFIG.PUBLIC_KEY.startsWith("YOUR_");
