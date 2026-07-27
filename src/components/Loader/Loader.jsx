import "./Loader.css";
import { useEffect, useState } from "react";

const messages = [
  "> Booting KemzyOS...",
  "> Loading React............. ✔️",
  "> Loading Components........ ✔️",
  "> Connecting GitHub......... ✔️",
  "> Initializing Portfolio.... ✔️",
  "> Welcome to kemzy.dev",
];

const Loader = () => {
  const [lines, setLines] = useState([]);

  useEffect(() => {
    let i = 0;

    const interval = setInterval(() => {
      setLines((prev) => [...prev, messages[i]]);
      i++;

      if (i === messages.length) {
        clearInterval(interval);
      }
    }, 450);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loader">

      <div className="terminal">

        {lines.map((line, index) => (
          <p key={index}>{line}</p>
        ))}

        {lines.length === messages.length && (
          <h2>ACCESS GRANTED</h2>
        )}

      </div>

    </div>
  );
};
export default Loader;