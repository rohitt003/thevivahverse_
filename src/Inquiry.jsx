
import React from "react";
import "./Inquiry.css";

function Inquiry() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;

    const name = form.name.value;
    const email = form.email.value;
    const phone = form.phone.value;
    const event = form.event.value;
    const date = form.date.value;
    const message = form.message.value;

    const whatsappNumber = "918305608952";

    const whatsappMessage = `
NEW INQUIRY - THE VIVAH VERSE

Name: ${name}
Email: ${email}
Phone: ${phone}
Event: ${event}
Date: ${date}
Message: ${message}
    `;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(url, "_blank");

    form.reset();
  };

  return (
    <section className="inquiry-section" id="inquiry">
      <div className="inquiry-content">

        <p>THE VIVAH VERSE</p>
        <h1>Let's Create Your Story</h1>
        <p>Tell us about your beautiful wedding celebration.</p>

        <form onSubmit={handleSubmit}>

          <input
            name="name"
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Your Email"
            required
          />

          <input
            name="phone"
            type="tel"
            placeholder="Phone Number"
            required
          />

          <select name="event" required defaultValue="">
            <option value="" disabled>Select Event</option>
            <option value="Wedding">Wedding</option>
            <option value="Pre-Wedding">Pre-Wedding</option>
            <option value="Engagement">Engagement</option>
            <option value="Reception">Reception</option>
          </select>

          <input name="date" type="date" />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
          />

          <button type="submit">
            SEND INQUIRY ↗
          </button>

        </form>
      </div>
    </section>
  );
}

export default Inquiry;
