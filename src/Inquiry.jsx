
import React from "react";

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
    <section
      className="scroll-mt-20 bg-[#f8f3ed] px-5 py-20"
      id="inquiry"
    >

      <div className="mx-auto max-w-[650px] text-center">

        {/* Heading */}

        <p className="mb-3 text-sm tracking-[4px] text-[#9c7156]">
          THE VIVAH VERSE
        </p>

        <h1 className="text-[32px] font-normal text-[#72513e] sm:text-[42px]">
          Let's Create Your Story
        </h1>

        <p className="mt-4 text-[#777]">
          Tell us about your beautiful wedding celebration.
        </p>

        {/* Inquiry Form */}

        <form
          onSubmit={handleSubmit}
          className="mt-[35px] flex flex-col gap-[18px]"
        >

          <input
            name="name"
            type="text"
            placeholder="Your Name"
            required
            className="border border-[#ded1c5] bg-[#e5ded7] p-[15px] text-[15px] outline-none transition focus:border-[#9c7156]"
          />

          <input
            name="email"
            type="email"
            placeholder="Your Email"
            required
            className="border border-[#ded1c5] bg-[#e5ded7] p-[15px] text-[15px] outline-none transition focus:border-[#9c7156]"
          />

          <input
            name="phone"
            type="tel"
            placeholder="Phone Number"
            required
            className="border border-[#ded1c5] bg-[#e5ded7] p-[15px] text-[15px] outline-none transition focus:border-[#9c7156]"
          />

          <select
            name="event"
            required
            defaultValue=""
            className="border border-[#ded1c5] bg-[#e5ded7] p-[15px] text-[15px] outline-none focus:border-[#9c7156]"
          >
            <option value="" disabled>
              Select Event
            </option>

            <option value="Wedding">Wedding</option>
            <option value="Pre-Wedding">Pre-Wedding</option>
            <option value="Engagement">Engagement</option>
            <option value="Reception">Reception</option>
          </select>

          <input
            name="date"
            type="date"
            className="border border-[#ded1c5] bg-[#e5ded7] p-[15px] text-[15px] outline-none focus:border-[#9c7156]"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            className="resize-none border border-[#ded1c5] bg-[#e5ded7] p-[15px] text-[15px] outline-none focus:border-[#9c7156]"
          />

          {/* Submit Button */}

          <button
            type="submit"
            className="cursor-pointer bg-[#9c7156] p-[17px] text-white transition duration-300 hover:bg-[#72513e]"
          >
            SEND INQUIRY ↗
          </button>

        </form>

      </div>

    </section>
  );
}

export default Inquiry;
