import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer-section">
      <Container>
        <Row className="align-items-center">
          {/* Left Text */}
          <Col
            md={6}
            xs={12}
            className="text-center text-md-start mb-3 mb-md-0"
          >
            <motion.p
              className="footer-text"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              © {new Date().getFullYear()} My Portfolio | Designed with ❤️
            </motion.p>
          </Col>

          {/* Social Icons */}
          <Col md={6} xs={12} className="text-center text-md-end">
            <motion.div
              className="footer-icons"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <a
                href="mailto:yourmail@example.com"
                target="_blank"
                rel="noreferrer"
              >
                <FaEnvelope />
              </a>
              <a
                href="https://github.com/username"
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub />
              </a>
              <a
                href="https://linkedin.com/in/username"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://twitter.com/username"
                target="_blank"
                rel="noreferrer"
              >
                <FaTwitter />
              </a>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
