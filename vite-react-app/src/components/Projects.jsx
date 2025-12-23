const ProjectsList = [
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

function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="project-list">
        {ProjectsList.map((project, index) => (
          <div key={index} className="project-item">
            <h3>{project.title}</h3>
            <h3>{project.description}</h3>
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
export default Projects;
