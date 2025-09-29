import React from "react";
import { Container, Row, Col, ProgressBar } from "react-bootstrap";
import { motion } from "framer-motion";
import { skills } from "../data/skills"; // Import skills data

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <Container>
        <motion.h2
          className="skills-title text-center"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          My <span>Skills</span>
        </motion.h2>

        <Row className="mt-5">
          {skills.map((skill, index) => (
            <Col md={6} xs={12} key={skill.id} className="mb-4">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h5 className="skill-name">{skill.name}</h5>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <ProgressBar
                    now={skill.level}
                    label={`${skill.level}%`}
                    className="skill-bar"
                  />
                </motion.div>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Skills;
