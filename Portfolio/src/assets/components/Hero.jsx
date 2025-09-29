import React from "react";
import { motion } from "framer-motion";
import { Button } from "react-bootstrap";

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        {/* Title */}
        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Hi, I’m <span className="highlight">MAHARAJA M</span>
        </motion.h1>

        {/* Static Subtitle */}
        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Frontend Developer | Passionate Learner  | Fresher | Problem Solver
        </motion.p>

        {/* Buttons */}
        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <Button variant="primary" href="#projects" className="mx-2 hero-btn">
            View Projects
          </Button>
          <Button
            variant="outline-light"
            href="/Resume.pdf"
            className="mx-2 hero-btn"
          >
            Download Resume
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
