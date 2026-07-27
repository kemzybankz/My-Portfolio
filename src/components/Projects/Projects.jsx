import "./Projects.css";
import Skifrost from "../../assets/images/projects/Skifrost.png";
import studentBudget from "../../assets/images/projects/StudentBudget.png";
import Nimb from "../../assets/images/projects/Nimb.png";
import {motion} from "framer-motion";
const projects = [
  {
    title: "Weather App",
    image: Skifrost,
    description:
      "Modern weather application using React and OpenWeather API.",
    tech: ["React", "CSS", "API"],
    github: "https://github.com/kemzybankz/Skifrost.git",
    live: "https://skifrost.vercel.app/",
  },

  {
    title: "Student Budget App",
    image: studentBudget,
    description:
      "simple student budget tracker .",
    tech: ["Html", "Javascript", "CSS"],
    github: "https://github.com/kemzybankz/student-budget-app.git",
    live: "https://student-budget-app-ecru.vercel.app/",
  },
  {
    title: "Nimb weather forecast",
    image: Nimb,
    description:
      "Advanced weather checker and forecas.",
    tech: ["Html", "Javascript", "CSS", "React"],
    github: "https://github.com/kemzybankz/student-budget-app.git",
    live: "https://student-budget-app-ecru.vercel.app/",
  },
];

const Projects = () => {
  return (
    <motion.section
  id="projects"
  className="projects"
  initial={{ opacity: 0, scale: 0.9 }}
  whileInView={{ opacity: 1, scale: 1 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>
      <h2>Featured Projects</h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
  className="project-card"
  key={index}
  whileHover={{
    y: -15,
    rotateX: 5,
    rotateY: -5,
    scale: 1.03,
  }}
  transition={{ type: "spring", stiffness: 250 }}
>
            <div className="project-image">
              <img
                src={project.image}
                alt={project.title}
              />
            </div>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="tech-stack">
              {project.tech.map((item, i) => (
                <span key={i}>{item}</span>
              ))}
            </div>

            <div className="project-buttons">
             <a
  href={project.live}
  target="_blank"
  rel="noopener noreferrer"
>
  Live Demo
</a>

<a
  href={project.github}
  target="_blank"
  rel="noopener noreferrer"
>
  GitHub
</a>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Projects;