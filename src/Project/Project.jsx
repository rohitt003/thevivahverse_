
import React from "react";
import "./Projects.css";
import { Link } from "react-router-dom";

function Projects() {

  const projects = [
    {
      id: 1,
      title: "Royal Wedding",
      category: "Wedding Photography",
      year: "2025",
    //   image: "/images/project1.jpg"
    },
    {
      id: 2,
      title: "Pre Wedding Story",
      category: "Pre Wedding",
      year: "2025",
    //   image: "/images/project2.jpg"
    },
    {
      id: 3,
      title: "Cinematic Films",
      category: "Cinematic",
      year: "2024",
    //   image: "/images/project3.jpg"
    },
    {
      id: 4,
      title: "Luxury Portrait",
      category: "Portrait Photography",
      year: "2025",
    //   image: "/images/project4.jpg"
    },
    {
      id: 5,
      title: "Traditional Wedding",
      category: "Wedding Photography",
      year: "2024",
    //   image: "/images/project5.jpg"
    },
    {
      id: 6,
      title: "Special Moments",
      category: "Event Photography",
      year: "2025",
    //   image: "/images/project6.jpg"
    }
  ];

  return (
    <div className="projects-page">

      <section className="projects-hero">
        <span>OUR CREATIVE WORK</span>
        <h1>Our Projects</h1>
        <p>
          Every project tells a story.
          Explore our creativity through the lens.
        </p>
      </section>

      <section className="projects-section">

        <div className="projects-heading">
          <span>PORTFOLIO</span>
          <h2>Stories We've Captured</h2>
        </div>

        <div className="projects-grid">

          {projects.map((project) => (
            <div className="project-card" key={project.id}>

              <div className="project-image">
                <img
                  src={project.image}
                  alt={project.title}
                />

                <div className="project-overlay">
                  <span>{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.year}</p>
                </div>
              </div>

            </div>
          ))}

        </div>

      </section>

      <section className="projects-cta">
        <h2>Have a Project in Mind?</h2>
        <p>Let's create something beautiful together.</p>
        <Link to="/contact">Let's Connect</Link>
      </section>

    </div>
  );
}

export default Projects;
