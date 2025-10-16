import React, { useState } from "react";
import ContactForm from "../components/ContactForm";
import BookingComponent from "../components/BookingComponent";

export default function FormAndBookingSection() {
  // State for contact form
  const [contactData, setContactData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    service: "",
    message: "",
  });

  // State for booking
  const [bookingData, setBookingData] = useState({
    date: new Date(), // Initialize with current date
    time: "",
    timezone: "",
  });

  // Handle form change
  const handleContactChange = (e) => {
    const { name, value } = e.target;
    setContactData({ ...contactData, [name]: value });
  };

  // Handle booking submit
  const handleSubmit = () => {
    const { name, email, phone, subject, service, message } = contactData;
    const { date, time, timezone } = bookingData;

    if (
      !name ||
      !email ||
      !phone ||
      !subject ||
      !service ||
      !message ||
      !time ||
      !timezone ||
      !date
    ) {
      alert("Please fill all form fields and select a meeting slot.");
      return;
    }

    alert(`
📄 Contact Info
Name: ${name}
Email: ${email}
Phone: ${phone}
Subject: ${subject}
Service: ${service}
Message: ${message}

📅 Booking Info
Date: ${date instanceof Date ? date.toDateString() : "Invalid date"}
Time: ${time}
Timezone: ${timezone}
    `);
  };

  return (
    <section className="w-full py-8 px-4 sm:px-6 lg:px-8 xl:px-16 2xl:px-24 bg-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left: Title & Image */}
        <div className="p-6 md:sticky md:top-10 md:h-fit">
          <h1 className="text-3xl font-bold text-gray-800">Let's Connect</h1>
          <p className="mt-2 text-gray-600">
            Fill out the form to book your meeting slot with us.
          </p>
          <div className="mt-6 rounded-lg overflow-hidden">
            <img
              src="/contact-us/contact-us.png"
              alt="Contact Us"
              className="w-full h-auto object-cover rounded-lg hover:scale-[1.02] transition-transform duration-300"
            />
          </div>
        </div>

        {/* Booking Component */}
        <div className="space-y-4">
          <ContactForm data={contactData} onChange={handleContactChange} />
          <BookingComponent data={bookingData} setData={setBookingData} />
          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg"
          >
            Submit & Book Meeting
          </button>
        </div>
      </div>
    </section>
  );
}
