import React from "react";
import { Container, Row, Col, Image } from "react-bootstrap";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="about-section">
      <Container>
        <Row className="align-items-center">
          {/* Profile Image */}
          <Col md={5} className="text-center mb-4 mb-md-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <Image
                src="/assets/profile.jpg" // change to your image path
                alt="Profile"
                roundedCircle
                fluid
                className="about-img"
              />
            </motion.div>
          </Col>

          {/* About Text */}
          <Col md={7}>
            <motion.div
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <h2 className="about-title">About Me</h2>

              <motion.p
                className="about-text"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
              >
                Hello! 👋 I'm <span className="highlight">Your Name</span>, a
                passionate <span className="highlight">Frontend Developer</span>{" "}
                specializing in building modern, responsive, and animated web
                applications using <span className="highlight">React.js</span>{" "}
                and <span className="highlight">Bootstrap</span>.
              </motion.p>

              <motion.p
                className="about-text"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
              >
                I love creating interactive UIs, exploring new web technologies,
                and building projects that combine clean design with powerful
                functionality.
              </motion.p>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;
