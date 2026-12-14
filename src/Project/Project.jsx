
import React from "react";
import { Link } from "react-router-dom";

function Projects() {
  const projects = [
    {
      id: 1,
      title: "Royal Wedding",
      category: "Wedding Photography",
      year: "2025",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800",
    },
    {
      id: 2,
      title: "Pre Wedding Story",
      category: "Pre Wedding",
      year: "2025",
      image: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=800",
    },
    {
      id: 3,
      title: "Cinematic Films",
      category: "Cinematic",
      year: "2024",
      image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800",
    },
    {
      id: 4,
      title: "Luxury Portrait",
      category: "Portrait Photography",
      year: "2025",
      image: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=800",
    },
    {
      id: 5,
      title: "Traditional Wedding",
      category: "Wedding Photography",
      year: "2024",
      image: "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=800",
    },
    {
      id: 6,
      title: "Special Moments",
      category: "Event Photography",
      year: "2025",
      image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#222]">

      {/* Hero Section */}
      <section className="text-center px-5 pt-[110px] pb-[90px] bg-[#f7f4f0]">

        <span className="text-xs tracking-[4px] text-[#a47b50]">
          OUR CREATIVE WORK
        </span>

        <h1 className="text-[43px] md:text-[65px] my-5 font-normal font-[Georgia]">
          Our Projects
        </h1>

        <p className="text-[#777] text-base">
          Every project tells a story.
          <br />
          Explore our creativity through the lens.
        </p>

      </section>

      {/* Projects Section */}
      <section className="px-[8%] py-20">

        <div className="text-center mb-[50px]">

          <span className="text-xs tracking-[4px] text-[#a47b50]">
            PORTFOLIO
          </span>

          <h2 className="text-[29px] md:text-[38px] font-normal font-[Georgia] mt-[15px]">
            Stories We've Captured
          </h2>

        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[25px]">

          {projects.map((project) => (
            <div
              className="overflow-hidden group"
              key={project.id}
            >

              {/* Image */}
              <div className="h-[350px] md:h-[380px] relative overflow-hidden bg-[#eee]">

                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-[600ms] ease-in-out group-hover:scale-[1.08]"
                />

                {/* Overlay */}
                <div className="absolute bottom-0 left-0 w-full px-5 py-[30px] text-white bg-gradient-to-t from-black/80 via-black/30 to-transparent">

                  <span className="text-xs tracking-[2px]">
                    {project.category}
                  </span>

                  <h3 className="text-[25px] my-2 font-[Georgia]">
                    {project.title}
                  </h3>

                  <p className="text-[13px]">
                    {project.year}
                  </p>

                </div>

              </div>

            </div>
          ))}

        </div>

      </section>

      {/* CTA Section */}
      <section className="text-center px-5 py-20 bg-[#f7f4f0]">

        <h2 className="text-[30px] md:text-[38px] font-normal font-[Georgia]">
          Have a Project in Mind?
        </h2>

        <p className="text-[#777] my-[15px] mb-[30px]">
          Let's create something beautiful together.
        </p>

        <Link
          to="/contact"
          className="inline-block bg-[#222] text-white px-[35px] py-[14px] transition duration-300 hover:bg-[#a47b50]"
        >
          Let's Connect
        </Link>

      </section>

    </div>
  );
}

export default Projects;
