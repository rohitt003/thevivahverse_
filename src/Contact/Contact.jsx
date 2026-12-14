
import React, { useState } from "react";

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
    <div className="min-h-screen bg-[#f8f6f1] text-[#292720] font-[Arial]">

      {/* Hero Section */}

      <section className="text-center px-5 pt-[75px] pb-[75px] md:pt-[110px] md:pb-[85px] bg-[#f1eee7]">

        <p className="text-[11px] tracking-[5px] text-[#9c896b]">
          THE BEGINNING OF FOREVER
        </p>

        <h1 className="font-[Georgia] text-[42px] md:text-[76px] font-normal my-[25px]">
          Let's Create <i className="text-[#a68c65]">Memories</i>
        </h1>

        <p className="max-w-[550px] mx-auto leading-[1.8] text-[#777267] text-[15px]">
          Every beautiful story begins with a conversation.
          Tell us about your special day.
        </p>

      </section>

      {/* Contact Main */}

      <section className="max-w-[1200px] mx-auto my-[50px] md:my-[90px] px-[18px] md:px-[30px] grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] gap-[50px] md:gap-[90px]">

        {/* Left Side */}

        <div>

          <p className="tracking-[4px] text-[#a68c65] text-xs">
            GET IN TOUCH
          </p>

          <h2 className="font-[Georgia] text-[35px] md:text-[43px] font-normal leading-[1.3] my-[25px]">
            We'd Love To Hear <i className="text-[#a68c65]">Your Story</i>
          </h2>

          <p className="text-[15px] leading-[2] text-[#777267] mb-[45px]">
            Your wedding is more than just a day.
            It's a collection of emotions, promises and
            unforgettable moments. Let's capture them forever.
          </p>

          {/* Email */}

          <div className="mb-8">

            <span className="text-[#a68c65] text-[11px] tracking-[3px]">
              EMAIL
            </span>

            <h4 className="font-[Georgia] text-[17px] font-normal mt-[10px]">
              yourmail@gmail.com
            </h4>

          </div>

          {/* Phone */}

          <div className="mb-8">

            <span className="text-[#a68c65] text-[11px] tracking-[3px]">
              PHONE
            </span>

            <h4 className="font-[Georgia] text-[17px] font-normal mt-[10px]">
              +91 YOUR PHONE NUMBER
            </h4>

          </div>

          {/* Location */}

          <div className="mb-8">

            <span className="text-[#a68c65] text-[11px] tracking-[3px]">
              LOCATION
            </span>

            <h4 className="font-[Georgia] text-[17px] font-normal mt-[10px]">
              Bhopal, Madhya Pradesh
            </h4>

          </div>

          {/* Instagram */}

          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-[15px] text-[#9c8056] tracking-[2px] text-xs border-b border-[#9c8056] pb-2 hover:text-[#292720] transition"
          >
            FOLLOW OUR JOURNEY ↗
          </a>

        </div>

        {/* Right Side Form */}

        <div className="bg-white p-[25px_18px] md:p-[45px] shadow-[0_10px_35px_rgba(0,0,0,0.04)]">

          <h3 className="font-[Georgia] text-[25px] md:text-[29px] font-normal">
            Tell Us About Your Wedding
          </h3>

          <p className="text-[#888] text-[13px] mt-3 mb-[35px]">
            Fill in the details below and we'll get back to you.
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-[22px]"
          >

            {/* Name */}

            <div className="flex flex-col gap-[10px]">

              <label className="text-xs tracking-[1px] text-[#6e675b]">
                Your Name *
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full p-[14px_12px] border border-[#e6e1d8] bg-[#fcfbf8] outline-none text-[13px] text-[#333] focus:border-[#a68c65]"
              />

            </div>

            {/* Email */}

            <div className="flex flex-col gap-[10px]">

              <label className="text-xs tracking-[1px] text-[#6e675b]">
                Email Address *
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full p-[14px_12px] border border-[#e6e1d8] bg-[#fcfbf8] outline-none text-[13px] text-[#333] focus:border-[#a68c65]"
              />

            </div>

            {/* Phone */}

            <div className="flex flex-col gap-[10px]">

              <label className="text-xs tracking-[1px] text-[#6e675b]">
                Phone Number *
              </label>

              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full p-[14px_12px] border border-[#e6e1d8] bg-[#fcfbf8] outline-none text-[13px] text-[#333] focus:border-[#a68c65]"
              />

            </div>

            {/* Wedding Date */}

            <div className="flex flex-col gap-[10px]">

              <label className="text-xs tracking-[1px] text-[#6e675b]">
                Wedding Date
              </label>

              <input
                type="date"
                name="weddingDate"
                value={formData.weddingDate}
                onChange={handleChange}
                className="w-full p-[14px_12px] border border-[#e6e1d8] bg-[#fcfbf8] outline-none text-[13px] text-[#333] focus:border-[#a68c65]"
              />

            </div>

            {/* Location */}

            <div className="flex flex-col gap-[10px]">

              <label className="text-xs tracking-[1px] text-[#6e675b]">
                Wedding Location
              </label>

              <input
                type="text"
                name="location"
                placeholder="City / Wedding venue"
                value={formData.location}
                onChange={handleChange}
                className="w-full p-[14px_12px] border border-[#e6e1d8] bg-[#fcfbf8] outline-none text-[13px] text-[#333] focus:border-[#a68c65]"
              />

            </div>

            {/* Service */}

            <div className="flex flex-col gap-[10px]">

              <label className="text-xs tracking-[1px] text-[#6e675b]">
                What Are You Looking For?
              </label>

              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
                className="w-full p-[14px_12px] border border-[#e6e1d8] bg-[#fcfbf8] outline-none text-[13px] text-[#333] focus:border-[#a68c65]"
              >

                <option value="">Select a service</option>

                <option value="Wedding Photography">
                  Wedding Photography
                </option>

                <option value="Pre Wedding Shoot">
                  Pre Wedding Shoot
                </option>

                <option value="Cinematic Wedding Film">
                  Cinematic Wedding Film
                </option>

                <option value="Engagement">
                  Engagement
                </option>

                <option value="Other">
                  Other
                </option>

              </select>

            </div>

            {/* Message */}

            <div className="flex flex-col gap-[10px]">

              <label className="text-xs tracking-[1px] text-[#6e675b]">
                Tell Us More
              </label>

              <textarea
                name="message"
                rows="4"
                placeholder="Share your thoughts with us..."
                value={formData.message}
                onChange={handleChange}
                className="w-full p-[14px_12px] border border-[#e6e1d8] bg-[#fcfbf8] outline-none text-[13px] text-[#333] resize-y focus:border-[#a68c65]"
              ></textarea>

            </div>

            {/* Submit Button */}

            <button
              type="submit"
              className="p-[17px] bg-[#292720] text-white border-none cursor-pointer text-xs tracking-[2px] transition duration-300 hover:bg-[#a68c65]"
            >
              SEND YOUR INQUIRY ↗
            </button>

          </form>

        </div>

      </section>

      {/* Bottom Section */}

      <section className="text-center px-5 py-[75px] bg-[#eeebe3]">

        <p className="tracking-[5px] text-[#a68c65] text-[11px]">
          THE VIVAH VERSE
        </p>

        <h2 className="font-[Georgia] text-[25px] md:text-[42px] font-normal mt-5">
          Every Love Story Deserves To Be{" "}
          <i className="text-[#a68c65]">Remembered.</i>
        </h2>

      </section>

    </div>
  );
}

export default Contact;
