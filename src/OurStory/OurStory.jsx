
import React from "react";
import "./OurStory.css";

function OurStory() {
  return (
    <div className="our-story">

      {/* Hero Section */}
      <section className="story-hero">
        <div className="story-overlay">
          <p>THE VIVAH VERSE</p>
          <h1>Every Love Has <br /> A Story</h1>
          <span>And we are here to capture yours.</span>
        </div>
      </section>

      {/* Introduction */}
      <section className="story-intro">
        <p className="story-label">OUR STORY</p>
        <h2>
          More Than Photography,
          <br />
          <span>A Way Of Preserving Forever.</span>
        </h2>

        <p>
          At The Vivah Verse, we believe every wedding
          is a beautiful story waiting to be told.
          From little smiles to unforgettable emotions,
          we capture every moment with creativity and love.
        </p>
      </section>

      {/* Philosophy */}
      <section className="story-philosophy">
        <div className="philosophy-image">
          <img
            src="/images/wedding-story.jpg"
            alt="Wedding memories"
          />
        </div>

        <div className="philosophy-text">
          <p>WHAT WE BELIEVE</p>
          <h2>Moments Fade.<br />Memories Stay.</h2>
          <p>
            We don't just take pictures.
            We create timeless memories that let you
            relive the magic of your special day.
          </p>
        </div>
      </section>

      {/* Promise */}
      <section className="story-promise">
        <p>OUR PROMISE</p>
        <h2>Your Story. Our Passion.</h2>
        <p>
          Every frame has a feeling.
          Every photograph has a story.
          And every story deserves to be remembered.
        </p>
      </section>

    </div>
  );
}

export default OurStory;
