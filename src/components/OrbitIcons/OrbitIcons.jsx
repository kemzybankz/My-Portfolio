import "./OrbitIcons.css";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaGithub,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTailwindcss,
} from "react-icons/si";

const OrbitIcons = () => {
  return (
    <div className="orbit-container">
      <FaReact className="icon react" />
      <SiJavascript className="icon js" />
      <FaHtml5 className="icon html" />
      <FaCss3Alt className="icon css" />
      <SiTailwindcss className="icon tailwind" />
      <FaGithub className="icon github" />
    </div>
  );
};

export default OrbitIcons;