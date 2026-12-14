
import React from "react";

function OurStory() {
  return (
    <div className="bg-[#faf8f4] font-serif text-[#29251f]">

      {/* Hero Section */}

      <section
        className="flex h-[85vh] items-center justify-center bg-cover bg-center text-center text-white"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url("/images/our-story-hero.jpg")`
        }}
      >
        <div className="px-5">

          <p className="mb-5 text-xs tracking-[5px]">
            THE VIVAH VERSE
          </p>

          <h1 className="text-[45px] font-normal leading-[1.1] sm:text-[65px] md:text-[90px]">
            Every Love Has
            <br />
            A Story
          </h1>

          <span className="mt-5 block text-[17px]">
            And we are here to capture yours.
          </span>

        </div>
      </section>

      {/* Introduction */}

      <section className="px-[7%] py-[70px] text-center md:px-[10%] md:py-[110px]">

        <p className="mb-6 text-xs tracking-[5px] text-[#a68b62]">
          OUR STORY
        </p>

        <h2 className="text-[32px] font-normal leading-[1.3] sm:text-[42px] md:text-[55px]">
          More Than Photography,
          <br />
          <span className="text-[#a68b62]">
            A Way Of Preserving Forever.
          </span>
        </h2>

        <p className="mx-auto mt-[25px] max-w-[650px] leading-[1.9] text-[#777]">
          At The Vivah Verse, we believe every wedding
          is a beautiful story waiting to be told.
          From little smiles to unforgettable emotions,
          we capture every moment with creativity and love.
        </p>

      </section>

      {/* Philosophy */}

      <section className="grid grid-cols-1 items-center gap-[30px] px-[7%] py-10 md:grid-cols-2 md:gap-[65px] md:px-[10%] md:py-[60px]">

        {/* Image */}

        <div>
          <img
            src="/images/wedding-story.jpg"
            alt="Wedding memories"
            className="h-[400px] w-full object-cover md:h-[550px]"
          />
        </div>

        {/* Text */}

        <div>

          <p className="mb-5 text-xs tracking-[5px] text-[#a68b62]">
            WHAT WE BELIEVE
          </p>

          <h2 className="mb-6 text-[38px] font-normal leading-[1.2] sm:text-[48px]">
            Moments Fade.
            <br />
            Memories Stay.
          </h2>

          <p className="leading-[1.9] text-[#777]">
            We don't just take pictures.
            We create timeless memories that let you
            relive the magic of your special day.
          </p>

        </div>

      </section>

      {/* Promise */}

      <section className="bg-[#eee8df] px-[7%] py-[80px] text-center md:px-[10%] md:py-[110px]">

        <p className="mb-5 text-xs tracking-[5px] text-[#a68b62]">
          OUR PROMISE
        </p>

        <h2 className="mb-6 text-[35px] font-normal sm:text-[48px]">
          Your Story. Our Passion.
        </h2>

        <p className="mx-auto max-w-[650px] leading-[1.9] text-[#777]">
          Every frame has a feeling.
          Every photograph has a story.
          And every story deserves to be remembered.
        </p>

      </section>

    </div>
  );
}

export default OurStory;
