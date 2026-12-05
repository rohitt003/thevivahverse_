
import React from "react";
import "./App.css";
import Inquiry from "./Inquiry";
import Founder from "./Founder/Founder";
import OurStory from "./OurStory/OurStory";
import Gallery from "./Gallery/Gallery";
import Contact from "./Contact/Contact";
// import Projects from "./Project/Project";


import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

function Home() {
  return (
    <div className="founder-page">

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          THE <span>VIVAH VERSE</span>
          <small>CAPTURING FOREVER</small>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <Link to="/our-story">Our Story</Link>
          <a href="#projects">Projects</a>
          <Link to="/founder">Founder</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/contact">Contact</Link>
          <a href="#inquiry" id="inquiryBtn">Inquiry</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="subtitle">THE HEART BEHIND THE LENS</p>
          <h1>Every Frame<br />Has A Story.</h1>
          <p>
            Behind every beautiful photograph is a vision,
            a passion and a story waiting to be told.
          </p>
          <a href="#founder" className="hero-btn">
            DISCOVER MY STORY
          </a>
        </div>
      </section>


      {/* Founder Section */}
      <section className="founder-section" id="founder">
        <div className="founder-image">
          <img
            src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=900"
            alt="Photography camera"
          />
        </div>

        <div className="founder-content">
          <p className="subtitle">A LITTLE INTRODUCTION</p>
          <h2>Meet The Founder</h2>
          <div className="line"></div>

          <p>
            Hello, I'm the creative mind behind The Vivah Verse.
            Photography for me is not just about capturing
            pictures; it's about capturing emotions, stories
            and moments that last forever.
          </p>

          <p>
            Every wedding is unique. Every couple has a story.
            My vision is to preserve those beautiful memories
            through timeless photography and cinematic storytelling.
          </p>

          <h3>With Love,</h3>
          <h2 className="signature">The Founder</h2>
          <p className="brand-name">THE VIVAH VERSE</p>
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects-section" id="projects">
        <p className="subtitle">OUR CREATIVE WORK</p>
        <h2>Our Projects</h2>

        <div className="projects-container">

          <div className="project-card">
            <h3>Wedding Photography</h3>
            <p>Beautiful moments captured forever.</p>
            <a
              href="https://drive.google.com/drive/folders/1G9tniremcub3dZ1eZILwkW8By6rah5U6?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Project ↗
            </a>
          </div>

          <div className="project-card">
            <h3>Pre-Wedding Shoot</h3>
            <p>Explore our pre-wedding stories.</p>
            <a
              href="https://drive.google.com/drive/folders/1senzOb3_sslkXHlZ4Ns05J43H0bOBIhM?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Project ↗
            </a>
          </div>

        </div>
      </section>

      {/* Founder's Message */}
      <section className="message-section" id="story">
        <p className="subtitle">A MESSAGE FROM THE HEART</p>
        <h2>
          We Don't Just Capture Pictures,<br />
          We Preserve Feelings.
        </h2>

        <p className="message">
          "My dream is to turn fleeting moments into
          everlasting memories. Because years from now,
          when you look back at your wedding photographs,
          I want you to feel the same happiness all over again."
        </p>
      </section>

      {/* Behind the Lens */}
      <section className="gallery-section" id="gallery">
        <p className="subtitle">OUR WORLD THROUGH THE LENS</p>
        <h2>Behind The Lens</h2>

        <div className="gallery">
          <img
            src="https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=800"
            alt="Wedding photography"
          />
          <img
            src="https://images.unsplash.com/photo-1519741497674-611481863552?w=800"
            alt="Wedding couple"
          />
          <img
            src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800"
            alt="Wedding moments"
          />
        </div>
      </section>

      {/* Philosophy */}
      <section className="philosophy">
        <h2>Moments Fade.<br />Memories Stay Forever.</h2>
        <p>
          Real emotions. Timeless memories. Beautiful stories.
        </p>
      </section>

      {/* Contact */}
      <section className="contact-section" id="contact">
        <p className="subtitle">LET'S CREATE SOMETHING BEAUTIFUL</p>
        <h2>Your Story Deserves To Be Remembered.</h2>
        <a
          href="https://www.instagram.com/thevivahverse_/"
          className="contact-btn"
        >
          LET'S CONNECT
        </a>
      </section>

      {/* Footer */}
      <footer>
        <h2>THE VIVAH VERSE</h2>
        <p>Capturing Love, Creating Memories.</p>
        <p>© 2026 The Vivah Verse. All Rights Reserved.</p>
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
        
      </Routes>
    </BrowserRouter>
  );
}



export default App;
