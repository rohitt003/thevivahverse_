
import React from "react";
import Inquiry from "./Inquiry";
import Founder from "./Founder/Founder";
import OurStory from "./OurStory/OurStory";
import Gallery from "./Gallery/Gallery";
import Contact from "./Contact/Contact";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

function Home() {
  return (
    <div className="bg-[#f9f6f0] text-[#29231f] font-[Poppins]">

      {/* Navbar */}
      <nav className="min-h-[85px] px-[8%] py-5 flex flex-col md:flex-row justify-between items-center gap-5 bg-[#fffdf9]">

        <div className="font-[Playfair_Display] text-xl tracking-[3px] text-center">
          THE <span className="text-[#b18b58]">VIVAH VERSE</span>

          <small className="block font-[Poppins] text-[9px] tracking-[4px] text-center">
            CAPTURING FOREVER
          </small>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-[30px]">

          <a href="#home" className="text-[13px] hover:text-[#b18b58]">
            Home
          </a>

          <Link to="/our-story" className="text-[13px] hover:text-[#b18b58]">
            Our Story
          </Link>

          <a href="#projects" className="text-[13px] hover:text-[#b18b58]">
            Projects
          </a>

          <Link to="/founder" className="text-[13px] hover:text-[#b18b58]">
            Founder
          </Link>

          <Link to="/gallery" className="text-[13px] hover:text-[#b18b58]">
            Gallery
          </Link>

          <Link to="/contact" className="text-[13px] hover:text-[#b18b58]">
            Contact
          </Link>

          <Link
            to="/inquiry"
            id="inquiryBtn"
            className="bg-[#b18b58] text-white text-[11px] tracking-[2px] px-3 py-2 hover:bg-[#29231f] transition"
          >
            Inquiry
          </Link>

        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-[550px] md:min-h-[650px] flex items-center px-[7%] md:px-[10%] text-white bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(0,0,0,.68), rgba(0,0,0,.12)), url('https://images.unsplash.com/photo-1519741497674-611481863552?w=1800')",
        }}
      >
        <div className="max-w-[550px]">

          <p className="text-[#b18b58] text-[11px] tracking-[4px] mb-5">
            THE HEART BEHIND THE LENS
          </p>

          <h1 className="font-[Playfair_Display] text-[50px] md:text-[70px] lg:text-[85px] font-normal leading-[1.15] mb-6">
            Every Frame
            <br />
            Has A Story.
          </h1>

          <p className="text-sm leading-[2] text-[#eee] mb-[30px]">
            Behind every beautiful photograph is a vision,
            a passion and a story waiting to be told.
          </p>

          <a
            href="#founder"
            className="inline-block px-7 py-[15px] bg-[#b18b58] text-white text-[11px] tracking-[2px] hover:bg-[#29231f] transition"
          >
            DISCOVER MY STORY
          </a>

        </div>
      </section>

      {/* Founder Section */}
      <section
        id="founder"
        className="px-[7%] md:px-[10%] py-[65px] md:py-[110px] flex flex-col md:flex-row items-center gap-10 md:gap-[90px]"
      >

        <div className="w-full md:flex-1">
          <img
            src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=900"
            alt="Photography camera"
            className="w-full h-[400px] md:h-[540px] object-cover"
          />
        </div>

        <div className="w-full md:flex-1">

          <p className="text-[#b18b58] text-[11px] tracking-[4px] mb-5">
            A LITTLE INTRODUCTION
          </p>

          <h2 className="font-[Playfair_Display] text-[36px] md:text-[45px] font-normal mb-5">
            Meet The Founder
          </h2>

          <div className="w-[65px] h-[2px] bg-[#b18b58] mb-[25px]"></div>

          <p className="text-[13px] text-[#777] leading-[2.2] mb-5">
            Hello, I'm the creative mind behind The Vivah Verse.
            Photography for me is not just about capturing
            pictures; it's about capturing emotions, stories
            and moments that last forever.
          </p>

          <p className="text-[13px] text-[#777] leading-[2.2] mb-5">
            Every wedding is unique. Every couple has a story.
            My vision is to preserve those beautiful memories
            through timeless photography and cinematic storytelling.
          </p>

          <h3 className="font-[Playfair_Display] font-normal mt-[30px]">
            With Love,
          </h3>

          <h2 className="font-[Playfair_Display] text-[32px] italic my-1">
            The Founder
          </h2>

          <p className="text-[10px] tracking-[3px]">
            THE VIVAH VERSE
          </p>

        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="px-[8%] py-20 text-center bg-[#f8f3ed]"
      >

        <p className="text-[#b18b58] text-[11px] tracking-[4px] mb-5">
          OUR CREATIVE WORK
        </p>

        <h2 className="font-[Playfair_Display] text-[40px] text-[#72513e] mb-10">
          Our Projects
        </h2>

        <div className="flex justify-center gap-[25px] flex-wrap">

          <div className="w-full max-w-[280px] p-[35px_20px] bg-white border border-[#ded1c5]">

            <h3 className="text-[#72513e] font-[Playfair_Display] text-xl">
              Wedding Photography
            </h3>

            <p className="text-sm mt-3">
              Beautiful moments captured forever.
            </p>

            <a
              href="https://drive.google.com/drive/folders/1G9tniremcub3dZ1eZILwkW8By6rah5U6?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-[15px] px-[25px] py-3 bg-[#9c7156] text-white hover:bg-[#29231f] transition"
            >
              View Project ↗
            </a>

          </div>

          <div className="w-full max-w-[280px] p-[35px_20px] bg-white border border-[#ded1c5]">

            <h3 className="text-[#72513e] font-[Playfair_Display] text-xl">
              Pre-Wedding Shoot
            </h3>

            <p className="text-sm mt-3">
              Explore our pre-wedding stories.
            </p>

            <a
              href="https://drive.google.com/drive/folders/1senzOb3_sslkXHlZ4Ns05J43H0bOBIhM?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-[15px] px-[25px] py-3 bg-[#9c7156] text-white hover:bg-[#29231f] transition"
            >
              View Project ↗
            </a>

          </div>

        </div>
      </section>

      {/* Founder's Message */}
      <section className="bg-[#29231f] text-white text-center px-[7%] md:px-[15%] py-[75px] md:py-[110px]">

        <p className="text-[#b18b58] text-[11px] tracking-[4px] mb-5">
          A MESSAGE FROM THE HEART
        </p>

        <h2 className="font-[Playfair_Display] text-[32px] md:text-[45px] font-normal leading-[1.5] mb-[30px]">
          We Don't Just Capture Pictures,
          <br />
          We Preserve Feelings.
        </h2>

        <p className="max-w-[700px] mx-auto text-sm text-[#d6d0c8] leading-[2.3] italic">
          "My dream is to turn fleeting moments into
          everlasting memories. Because years from now,
          when you look back at your wedding photographs,
          I want you to feel the same happiness all over again."
        </p>

      </section>

      {/* Gallery */}
      <section className="px-[8%] py-[100px] text-center">

        <p className="text-[#b18b58] text-[11px] tracking-[4px] mb-5">
          OUR WORLD THROUGH THE LENS
        </p>

        <h2 className="font-[Playfair_Display] text-[36px] md:text-[45px] font-normal mb-[45px]">
          Behind The Lens
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          <img
            src="https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=800"
            alt="Wedding photography"
            className="w-full h-[350px] md:h-[380px] object-cover hover:scale-[1.03] transition duration-300"
          />

          <img
            src="https://images.unsplash.com/photo-1519741497674-611481863552?w=800"
            alt="Wedding couple"
            className="w-full h-[350px] md:h-[380px] object-cover hover:scale-[1.03] transition duration-300"
          />

          <img
            src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800"
            alt="Wedding moments"
            className="w-full h-[350px] md:h-[380px] object-cover hover:scale-[1.03] transition duration-300"
          />

        </div>
      </section>

      {/* Philosophy */}
      <section className="text-center px-5 py-[110px] bg-[#e9dfd1]">

        <h2 className="font-[Playfair_Display] text-[36px] md:text-[50px] font-normal leading-[1.4]">
          Moments Fade.
          <br />
          Memories Stay Forever.
        </h2>

        <p className="mt-5 text-[13px] text-[#777]">
          Real emotions. Timeless memories. Beautiful stories.
        </p>

      </section>

      {/* Contact */}
      <section className="text-center px-5 py-[100px]">

        <p className="text-[#b18b58] text-[11px] tracking-[4px] mb-5">
          LET'S CREATE SOMETHING BEAUTIFUL
        </p>

        <h2 className="font-[Playfair_Display] text-[32px] md:text-[42px] font-normal mb-[30px]">
          Your Story Deserves To Be Remembered.
        </h2>

        <a
          href="https://www.instagram.com/thevivahverse_/"
          className="inline-block px-7 py-[15px] bg-[#b18b58] text-white text-[11px] tracking-[2px] hover:bg-[#29231f] transition"
        >
          LET'S CONNECT
        </a>

      </section>

      {/* Footer */}
      <footer className="bg-[#29231f] text-white text-center px-5 py-[45px]">

        <h2 className="font-[Playfair_Display] tracking-[4px] text-[22px]">
          THE VIVAH VERSE
        </h2>

        <p className="text-[#bbb] text-[11px] mt-3">
          Capturing Love, Creating Memories.
        </p>

        <p className="text-[#bbb] text-[11px] mt-3">
          © 2026 The Vivah Verse. All Rights Reserved.
          <br />
          For Enquiry call 
          <br />
           8305608952, 6269572793
        </p>

         <p className="text-[#bbb] text-[11px] mt-3">
          © 2026 The Vivah Verse Visit On Instagram
          <br />
          <a className="text-blue-500" href="https://www.instagram.com/thevivahverse_/">@thevivahverse_</a>
          <br />
          Visit Our Founder & Co-Founder's Instagram
          <br />
          <h1>
           <a className="text-blue-500" href="https://www.instagram.com/ad_photography2014/"> Founder Abhishek Narwariya </a>
          <br /> <a className="text-blue-500" href="https://www.instagram.com/_rohitt_003__/">Co-Founder Rohit Makode</a>
        </h1>
        </p>
       

      </footer>

    </div>
  );
}

// Main App with Routing
function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/our-story" element={<OurStory />} />

        <Route path="/founder" element={<Founder />} />

        <Route path="/gallery" element={<Gallery />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/inquiry" element={<Inquiry />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
