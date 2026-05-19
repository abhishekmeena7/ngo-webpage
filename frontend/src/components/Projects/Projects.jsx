import React from "react";
import "./Projects.css";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Seva",
      description:
        "Helping those in need with food, clothes, and essentials. We organize distributions and community drives to reach vulnerable families."
    },
    {
      id: 2,
      title: "Bachpanshala",
      description:
        "Providing education and care to underprivileged children through learning hubs, tutoring, and holistic development activities."
    },
    {
      id: 3,
      title: "Jeev",
      description:
        "Supporting and rescuing animals — rescue operations, feeding programs, and medical support for injured or stray animals."
    },
    {
      id: 4,
      title: "Udaan",
      description:
        "Empowering women with skills and opportunities via vocational training, mentorship, and small-business support."
    },
    {
      id: 5,
      title: "Prakriti",
      description:
        "Protecting the environment through clean-up drives, tree plantation campaigns, and sustainability workshops."
    },
    {
      id: 6,
      title: "Vikas",
      description:
        "Helping youth grow through internships, skill-building programs, and career-readiness initiatives for long-term employability."
    }
  ];

  return (
    <div className="project-container">
      <div className="top-container">
        <h1>Our 6 Impactful Projects</h1>
        <p style={{ maxWidth: 900, margin: '12px auto 0', color: '#555' }}>
          Here our 6 impactful projects: Seva, Bachpanshala, Jeev, Udaan,
          Prakriti and Vikas. As an intern you'll contribute to real causes and
          gain valuable experience. Our goal: Uniting Minds for A Change.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
