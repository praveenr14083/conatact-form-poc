import axios from "axios";
import { ENV } from "../../../config/env.config.js";

export const appendToGoogleSheet = async (data) => {
  try {
    const response = await axios.post(ENV.GOOGLE_SCRIPT_URL, data);
    console.log("✅ Data saved to Google Sheet:", response.data);
  } catch (error) {
    console.error("❌ Google Sheet Error:", error.message);
    throw new Error("Failed to save to Google Sheet");
  }
};
