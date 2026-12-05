
import React, { useState } from "react";
import "./Gallery.css";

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
    <div className="gallery-page">

      {/* Gallery Header */}

      <section className="gallery-header">
        <p>OUR CREATIVE COLLECTION</p>

        <h1>
          Captured <span>Moments</span>
        </h1>

        <h3>Every Frame Tells A Beautiful Story</h3>

        <p className="gallery-intro">
          Explore our collection of timeless photographs,
          cinematic stories and unforgettable memories.
        </p>
      </section>

      {/* Categories */}

      <section className="gallery-categories">
        {categories.map((category) => (
          <button
            key={category}
            className={
              activeCategory === category ? "active" : ""
            }
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </section>

      {/* Gallery Images */}

      <section className="gallery-grid">
        {filteredPhotos.map((photo) => (
          <div className="gallery-card" key={photo.id}>

            <img src={photo.image} alt={photo.title} />

            <div className="gallery-overlay">
              <h3>{photo.title}</h3>
              <p>{photo.category}</p>
            </div>

          </div>
        ))}
      </section>

    </div>
  );
}

export default Gallery;
