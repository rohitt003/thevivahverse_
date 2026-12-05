
import React, { useState } from "react";
import "./Contact.css";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    weddingDate: "",
    location: "",
    service: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
Hello The Vivah Verse!

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Wedding Date: ${formData.weddingDate}
Location: ${formData.location}
Service: ${formData.service}

Message: ${formData.message}
    `;

    const whatsappURL =
      `https://wa.me/91YOURNUMBER?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <div className="contact-page">

      {/* Hero Section */}

      <section className="contact-hero">
        <p className="contact-small-title">
          THE BEGINNING OF FOREVER
        </p>

        <h1>
          Let's Create <i>Memories</i>
        </h1>

        <p className="contact-hero-text">
          Every beautiful story begins with a conversation.
          Tell us about your special day.
        </p>
      </section>

      {/* Contact Content */}

      <section className="contact-main">

        {/* Left Side */}

        <div className="contact-left">

          <p className="contact-label">GET IN TOUCH</p>

          <h2>
            We'd Love To Hear <i>Your Story</i>
          </h2>

          <p className="contact-description">
            Your wedding is more than just a day.
            It's a collection of emotions, promises and
            unforgettable moments. Let's capture them forever.
          </p>

          <div className="contact-info-item">
            <span>EMAIL</span>
            <h4>yourmail@gmail.com</h4>
          </div>

          <div className="contact-info-item">
            <span>PHONE</span>
            <h4>+91 YOUR PHONE NUMBER</h4>
          </div>

          <div className="contact-info-item">
            <span>LOCATION</span>
            <h4>Bhopal, Madhya Pradesh</h4>
          </div>

          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="contact-social"
          >
            FOLLOW OUR JOURNEY ↗
          </a>

        </div>

        {/* Right Side Form */}

        <div className="contact-right">

          <h3>Tell Us About Your Wedding</h3>

          <p>
            Fill in the details below and we'll get back to you.
          </p>

          <form onSubmit={handleSubmit}>

            <div className="contact-input-group">
              <label>Your Name *</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-input-group">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-input-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-input-group">
              <label>Wedding Date</label>
              <input
                type="date"
                name="weddingDate"
                value={formData.weddingDate}
                onChange={handleChange}
              />
            </div>

            <div className="contact-input-group">
              <label>Wedding Location</label>
              <input
                type="text"
                name="location"
                placeholder="City / Wedding venue"
                value={formData.location}
                onChange={handleChange}
              />
            </div>

            <div className="contact-input-group">
              <label>What Are You Looking For?</label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
              >
                <option value="">Select a service</option>
                <option value="Wedding Photography">Wedding Photography</option>
                <option value="Pre Wedding Shoot">Pre Wedding Shoot</option>
                <option value="Cinematic Wedding Film">Cinematic Wedding Film</option>
                <option value="Engagement">Engagement</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="contact-input-group">
              <label>Tell Us More</label>
              <textarea
                name="message"
                rows="4"
                placeholder="Share your thoughts with us..."
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>

            <button type="submit" className="contact-submit">
              SEND YOUR INQUIRY ↗
            </button>

          </form>

        </div>

      </section>

      {/* Bottom Section */}

      <section className="contact-bottom">
        <p>THE VIVAH VERSE</p>
        <h2>Every Love Story Deserves To Be <i>Remembered.</i></h2>
      </section>

    </div>
  );
}

export default Contact;
