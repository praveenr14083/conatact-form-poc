import { Resend } from "resend";
import { ENV } from "../../../config/env.config.js";

const resend = new Resend(ENV.RESEND_API_KEY);

export const sendEmails = async (data) => {
  const {
    name,
    email,
    phone,
    subject,
    service,
    message,
    scheduledate,
    scheduletime,
    timezone,
  } = data;
  console.log(email);

  try {
    // Email to owner
    await resend.emails.send({
      from: "Contact Form <onboarding@resend.dev>", // must be verified in Resend
      to: ENV.OWNER_EMAIL,
      subject: `New Meeting Booking from ${name}`,
      html: `
        <h2>New Booking Received</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone}</p>
        <p><b>Service:</b> ${service}</p>
        <p><b>Subject:</b> ${subject}</p>
        <p><b>Message:</b> ${message}</p>
        <p><b>Schedule:</b> ${scheduledate} at ${scheduletime} (${timezone})</p>
      `,
    });

    // Email to customer
    await resend.emails.send({
      from: "Contact Form <onboarding@resend.dev>",
      to: email,
      subject: "Your meeting has been booked successfully!",
      html: `
        <h2>Hi ${name},</h2>
        <p>Thank you for booking.</p>
        <p><b>Date:</b> ${scheduledate}</p>
        <p><b>Time:</b> ${scheduletime} (${timezone})</p>
        <p>We’ll contact you soon!</p>
      `,
    });

    console.log("📨 Emails sent successfully");
  } catch (error) {
    console.error(
      "❌ Resend email error:",
      error.response?.data || error.message
    );
    throw new Error("Failed to send emails");
  }
};
