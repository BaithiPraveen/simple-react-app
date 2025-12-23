import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const name = "Praveen Baithi";
  const profession = "Software Engineer";
  const location = "Hyderabad, India";
  const Projects = [
    {
      title: "Project A",
      description: "Description for Project A",
    },
    {
      title: "Project B",
      description: "Description for Project B",
    },
    {
      title: "Project C",
      description: "Description for Project C",
    },
  ];

  return (
    <div className="App">
      {/*  Header Section */}
      <header className="header">
        <h1>{name}</h1>
        <p>{profession}</p>
        <p>{location}</p>
        <nav>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* About Section */}
      <section id="about" className="about">
        <h2>About Me</h2>
        <p>
          Hello! I'm {name}, a passionate {profession} based in {location}. I
          love building web applications and learning new technologies.
        </p>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <h2>Projects</h2>
        <div className="project-list">
          {Projects.map((project, index) => (
            <div key={index} className="project-item">
              <h3>{project.title}</h3>
              <h3>{project.description}</h3>
              <a href={project.link} target="_blank" rel="noopener noreferrer">View Project</a>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <h2>Contact Me</h2>
        <p>
          Feel free to reach out to me at:{" "}
          <a href="mailto: praveenbaithi@example.com">
            praveenbaithi@example.com
          </a>
        </p>
      </section>

      {/* Footer Section */}
      <footer className="footer">
        <p>&copy; 2025 {name}. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
