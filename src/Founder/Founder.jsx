
import React from "react";
import "./Founder.css";

function Founder() {
  return (
    <div className="founder-page">

      {/* Hero Section */}
      <section className="founder-hero">

        <div className="founder-content">
          <p className="founder-tag">
            THE PERSON BEHIND THE VISION
          </p>

          <h1>
            Meet Our <span>Founder</span>
          </h1>

          <h3>
            Turning Moments Into Timeless Stories.
          </h3>

          <p className="founder-description">
            Every picture has a story, every frame has an emotion
            and every moment deserves to be remembered.

            With a passion for cinematography and visual
            storytelling, our founder believes in creating
            timeless memories through the art of photography
            and filmmaking.
          </p>

          <button className="founder-btn">
            Our Journey
          </button>
        </div>

        <div className="founder-image">
          <img
            src="/src/assets/images/founder.jpg"
            alt="Founder of Ad Production"
          />
        </div>

      </section>

      {/* About Founder */}
      <section className="founder-about">

        <p className="founder-tag">OUR STORY</p>

        <h2>
          A Vision Beyond <span>Photography</span>
        </h2>

        <p>
          Ad Production was built with a simple vision —
          to capture emotions, preserve memories and tell
          beautiful stories through cinematic visuals.

          With 6 years of experience in cinematography,
          videography and filmmaking, we focus on creativity,
          quality and meaningful storytelling.
        </p>

      </section>

      {/* Experience */}
      <section className="founder-stats">

        <div className="stat-box">
          <h2>06+</h2>
          <p>Years Experience</p>
        </div>

        <div className="stat-box">
          <h2>100+</h2>
          <p>Projects Completed</p>
        </div>

        <div className="stat-box">
          <h2>100%</h2>
          <p>Creative Passion</p>
        </div>

      </section>

    </div>
  );
}

export default Founder;
