import "./App.css";
import {useEffect, useState} from "react"

import ScrollProgress from "./components/ScrollProgress/ScrollProgress";
import Background from "./components/Background/Background";
import Loader from "./components/Loader/Loader";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Cursor from "./components/Cursor/Cursor";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import BackToTop from "./components/BackToTop/BackToTop";
import ThemeToggle from "./components/ThemeToggle/ThemeToggle";

function App() {
  const [loading, setLoading] = useState(true);

useEffect(() => {
  const timer = setTimeout(() => {
    setLoading(false);
  }, 6800);

  return () => clearTimeout(timer);
}, []);

if (loading) {
  return <Loader />;
}
  return (
    <>
    <ScrollProgress />
      <Cursor />
      <Background />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
      <BackToTop />
      <ThemeToggle />
    </>
  );
}

export default App;