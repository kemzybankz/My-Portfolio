import "./Footer.css";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">

      <h2>&lt;Kemzy.dev /&gt;</h2>

      <p>
        Building modern web experiences with React.
      </p>

      <div className="footer-icons">

        <a
          href="https://github.com/kemzybankz"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub />
        </a>

        <a
          href="https://linkedin.com/in/ekemini-ibanga-9b7678359"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin />
        </a>

        <a href="mailto:ibangaekemini@gmail.com">
          <FaEnvelope />
        </a>

      </div>

      <p className="copyright">
        © 2026 Ekemini Ibanga. All Rights Reserved.
      </p>

    </footer>
  );
};

export default Footer;