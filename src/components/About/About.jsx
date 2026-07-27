import "./About.css";
import { motion } from "framer-motion";

const About = () => {
  return (
    <motion.section
  id="about"
  className="about"
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 0.8 }}
>
      <div className="about-content">
        <h2>About Me</h2>

        <p>
          Who I Am
I'm Ekemini Ibanga, a Frontend Developer passionate about building modern, responsive, and user-friendly web applications.
I specialize in React, JavaScript, CSS, and Tailwind CSS, focusing on clean code, smooth user experiences, and performance.
I'm constantly learning new technologies and enjoy transforming ideas into beautiful digital products.
        </p>

        <div className="stats">
          <div className="card">
            <h3>10+</h3>
            <p>Projects</p>
          </div>

          <div className="card">
            <h3>1+</h3>
            <p>Years Learning</p>
          </div>

          <div className="card">
            <h3>100%</h3>
            <p>Passion</p>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;