import React, { createContext, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import Header from "./components/Header/Header";
import Home from "./components/pages/Home";
import Skills from "./components/pages/Skills";
import Experience from "./components/pages/Experience";
import Projects from "./components/pages/Projects";
import Education from "./components/pages/Education";
import Contact from "./components/pages/Contact";
import Footer from "./components/pages/Footer";
import "./components/utils/theme.css";
import "./components/pages/styles/global.css";

export const ThemeContext = createContext(null);

const App = () => {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <MotionConfig reducedMotion="user">
        <Header />
        <main>
          <Home />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Contact />
        </main>
        <Footer />
      </MotionConfig>
    </ThemeContext.Provider>
  );
};

export default App;
