import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { motion } from "framer-motion";

const MyNavbar = () => {
  return (
    <motion.div
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Navbar expand="lg" bg="dark" variant="dark" fixed="top">
        <Container>
          {/* Logo / Brand */}
          <Navbar.Brand href="#home" className="fw-bold fs-4">
            MyPortfolio
          </Navbar.Brand>

          {/* Mobile toggle button */}
          <Navbar.Toggle aria-controls="basic-navbar-nav" />

          {/* Navbar links */}
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#about">About</Nav.Link>
              <Nav.Link href="#projects">Projects</Nav.Link>
              <Nav.Link href="#skills">Skills</Nav.Link>
              <Nav.Link href="#contact">Contact</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </motion.div>
  );
};

export default MyNavbar;
