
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
            src="/src/assets/Founder.jpg"
            alt="Founder of thevivahverse"
          />
         
        </div>
<div>
   <h3 className="founder-name">Abhishek Narvariya</h3>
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


  <section className="founder-hero">

        <div className="founder-content">
          <p className="founder-tag">
            THE PERSON BEHIND THE VISION
          </p>

          <h1>
            Meet Our <span>Co-Founder</span>
          </h1>

          <h3>
            Turning Moments Into Timeless Stories.
          </h3>

          <p className="founder-description">
            ### Meet Our Co-Founder

**Rohit Makode – Co-Founder, The Vivah Verse** <br />

With a passion for creativity, innovation, and visual storytelling, Rohit Makode is the Co-Founder of The Vivah Verse. He believes that every love story deserves to be captured with elegance, emotion, and authenticity.
Driven by a vision to build a meaningful photography and filmmaking brand, he focuses on bringing fresh ideas, creative direction, and a unique perspective to every project.
For him, The Vivah Verse is not just about photography; it's about creating timeless memories that couples can cherish for a lifetime.
**"Building stories, capturing emotions, and creating memories that last forever."**
          </p>

          <button className="founder-btn">
            Our Journey
          </button>
        </div>

        <div className="founder-image">
          <img
            src="/src/assets/Co-Founder.jpg"
            alt="Founder of Ad Production"
          />
        </div>
<div>
  <div>
   <h3 className="founder-name">
    Co-Founder 
    Rohit Makode</h3>
</div>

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
