import { TypeAnimation } from "react-type-animation";
import "./Hero.css";
import { motion } from "framer-motion";
import OrbitIcons from "../OrbitIcons/OrbitIcons";
import profile from "../../assets/images/profile.jpg";


const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const Hero = () => {
  return (
    <section className="hero" id="home">
      <motion.div
  className="hero-left"
  variants={container}
  initial="hidden"
  animate="show"
>
        <motion.p variants={item}>
  👋 Hello, I'm
</motion.p>

        <motion.h1 variants={item}>
  Ekemini Ibanga
</motion.h1>

      <motion.div variants={item}>
        <TypeAnimation
          sequence={[
            "Frontend Developer",
            2000,
            "React Developer",
            2000,
            "JavaScript Developer",
            2000,
            "Creative UI Engineer",
            2000,
          ]}
          wrapper="h2"
          speed={50}
          repeat={Infinity}
          className="typing"
        />
      </motion.div>

        <motion.p
        variants={item}
          className="hero-text"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          I create beautiful, responsive and interactive web experiences that
          leave lasting impressions.
        </motion.p>

        <motion.div
        variants={item}
         className="hero-buttons">
          <button>View Projects</button>
          <a
  href="/Ekemini-Ibanga-CV.pdf"
  download
>
  <button className="outline">Download CV</button>
</a>
        </motion.div>
      </motion.div>

    <motion.div
      className="hero-right"
      animate={{ y: [-10, 10, -10] }}
      transition={{
        repeat: Infinity,
        duration: 4,
        ease: "easeInOut",
      }}
    >
      <div className="profile-container">
  <OrbitIcons />

  <motion.img
    src={profile}
    alt="Profile"
    className="profile-img"
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.8, delay: 0.6 }}
  />
</div>
    </motion.div>
    </section>
  );
};

export default Hero;