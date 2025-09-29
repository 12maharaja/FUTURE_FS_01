import React, { useRef, useState } from "react";
import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";

const Contact = () => {
  const formRef = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_c2leq94", // ✅ Your Service ID
        "template_iagdvil", // ✅ Your Template ID
        formRef.current,
        "3j8A4ug_0mFHE6VJN" // ✅ Your Public Key
      )
      .then(
        () => {
          setStatus("success");
          formRef.current.reset();
          setTimeout(() => setStatus(""), 4000);
        },
        (error) => {
          console.error("EmailJS Error:", error);
          setStatus("error");
          setTimeout(() => setStatus(""), 4000);
        }
      );
  };

  return (
    <section id="contact" className="contact-section">
      <Container>
        <motion.h2
          className="contact-title text-center"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Get In <span>Touch</span>
        </motion.h2>

        <Row className="justify-content-center mt-4">
          <Col md={8} lg={6}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="contact-card p-4"
            >
              <Form ref={formRef} onSubmit={sendEmail}>
                <Form.Group className="mb-3">
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="user_name" // ✅ must match template variable
                    placeholder="Enter your name"
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="user_email" // ✅ must match template variable
                    placeholder="Enter your email"
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    name="message" // ✅ must match template variable
                    rows={4}
                    placeholder="Write your message here..."
                    required
                  />
                </Form.Group>

                <div className="text-center">
                  <Button variant="primary" type="submit">
                    Send Message
                  </Button>
                </div>
              </Form>

              {/* Status Messages */}
              {status === "success" && (
                <Alert variant="success" className="mt-3 text-center">
                  ✅ Your message has been sent!
                </Alert>
              )}
              {status === "error" && (
                <Alert variant="danger" className="mt-3 text-center">
                  ❌ Something went wrong. Check console for details.
                </Alert>
              )}
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Contact;
