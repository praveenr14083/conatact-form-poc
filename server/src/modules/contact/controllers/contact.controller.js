import { ContactSchema } from "../models/contact.model.js";
import { appendToGoogleSheet } from "../services/googlesheet.service.js";
import { sendEmails } from "../services/resend.service.js";

export const createContact = async (req, res) => {
  try {
    const validatedData = ContactSchema.parse(req.body);

    // Save to Google Sheet
    await appendToGoogleSheet(validatedData);

    // Send emails
    await sendEmails(validatedData);

    res.status(201).json({
      success: true,
      message: "Data saved and emails sent successfully",
    });
  } catch (error) {
    console.error("❌ Error:", error);
    if (error.errors) {
      res.status(400).json({
        success: false,
        message: "Validation Error",
        errors: error.errors,
      });
    } else {
      res.status(500).json({ success: false, message: "Server Error" });
    }
  }
};
