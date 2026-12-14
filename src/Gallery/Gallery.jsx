
import React, { useState } from "react";

function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Wedding",
    "Pre-Wedding",
    "Cinematic",
    "Portrait",
    "Events"
  ];

  const photos = [
    {
      id: 1,
      category: "Wedding",
      image: "/src/assets/images/wedding1.jpg",
      title: "Wedding Stories"
    },
    {
      id: 2,
      category: "Wedding",
      image: "/src/assets/images/wedding2.jpg",
      title: "Beautiful Moments"
    },
    {
      id: 3,
      category: "Pre-Wedding",
      image: "/src/assets/images/prewedding1.jpg",
      title: "Love Stories"
    },
    {
      id: 4,
      category: "Cinematic",
      image: "/src/assets/images/cinematic1.jpg",
      title: "Cinematic Frames"
    },
    {
      id: 5,
      category: "Portrait",
      image: "/src/assets/images/portrait1.jpg",
      title: "Portrait Photography"
    },
    {
      id: 6,
      category: "Events",
      image: "/src/assets/images/event1.jpg",
      title: "Special Events"
    }
  ];

  const filteredPhotos =
    activeCategory === "All"
      ? photos
      : photos.filter(
          (photo) => photo.category === activeCategory
        );

  return (
    <div className="min-h-screen bg-[#fff7f9] pb-20 font-[Arial,sans-serif]">

      {/* Gallery Header */}

      <section className="px-5 pt-20 pb-10 text-center sm:pt-[90px]">

        <p className="text-[13px] font-bold tracking-[4px] text-[#d85b86]">
          OUR CREATIVE COLLECTION
        </p>

        <h1 className="my-5 text-[38px] font-normal text-[#222] sm:text-[55px]">
          Captured{" "}
          <span className="text-[#d85b86]">
            Moments
          </span>
        </h1>

        <h3 className="text-xl font-normal text-[#222]">
          Every Frame Tells A Beautiful Story
        </h3>

        <p className="mx-auto my-5 max-w-[600px] leading-[1.8] text-[#777]">
          Explore our collection of timeless photographs,
          cinematic stories and unforgettable memories.
        </p>

      </section>

      {/* Categories */}

      <section className="flex flex-wrap justify-center gap-[15px] px-5 pt-[25px] pb-[45px]">

        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`cursor-pointer rounded-full border border-[#d85b86] px-[25px] py-3 text-sm transition-all duration-300 hover:bg-[#d85b86] hover:text-white ${
              activeCategory === category
                ? "bg-[#d85b86] text-white"
                : "bg-transparent text-[#d85b86]"
            }`}
          >
            {category}
          </button>
        ))}

      </section>

      {/* Gallery Images */}

      <section className="mx-auto grid max-w-[1250px] grid-cols-1 gap-[25px] px-[25px] sm:grid-cols-2 lg:grid-cols-3">

        {filteredPhotos.map((photo) => (
          <div
            className="group relative h-[350px] cursor-pointer overflow-hidden rounded-xl sm:h-[380px]"
            key={photo.id}
          >

            <img
              src={photo.image}
              alt={photo.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />

            {/* Image Overlay */}

            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent px-5 pt-[35px] pb-5 text-white opacity-0 transition-opacity duration-400 group-hover:opacity-100">

              <h3 className="mb-2 text-[21px]">
                {photo.title}
              </h3>

              <p className="text-sm text-[#ffc1d4]">
                {photo.category}
              </p>

            </div>

          </div>
        ))}

      </section>

    </div>
  );
}

export default Gallery;
