import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import { projects } from "../data/projects";


const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <Container>
        {/* Section Title */}
        <motion.h2
          className="projects-title text-center"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          My <span>Projects</span>
        </motion.h2>

        <Row className="mt-4">
          {projects.map((project, index) => (
            <Col md={4} sm={6} xs={12} key={project.id} className="mb-4">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <Card className="project-card h-100">
                  <div className="project-img-container">
                    <Card.Img
                      variant="top"
                      src={project.image}
                      alt={project.title}
                      className="project-img"
                    />
                  </div>
                  <Card.Body>
                    <Card.Title className="project-title">
                      {project.title}
                    </Card.Title>
                    <Card.Text className="project-desc">
                      {project.description}
                    </Card.Text>
                    <div className="d-flex justify-content-between">
                      <Button
                        variant="primary"
                        href={project.demo}
                        target="_blank"
                      >
                        Live Demo
                      </Button>
                      <Button
                        variant="outline-light"
                        href={project.github}
                        target="_blank"
                      >
                        GitHub
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Projects;
