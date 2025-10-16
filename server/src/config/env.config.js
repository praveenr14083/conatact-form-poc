import dotenv from "dotenv";

dotenv.config();

export const ENV = {
  PORT: process.env.PORT || 4000,
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  GOOGLE_SCRIPT_URL: process.env.GOOGLE_SCRIPT_URL, // Google Apps Script URL
  OWNER_EMAIL: process.env.OWNER_EMAIL, // your email
};
