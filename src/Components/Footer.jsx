import React from "react";
import { Container, Row, Col } from "react-bootstrap";

function Footer() {
  return (
    <footer className="bg-dark text-light py-4 ">
      <Container>
        <Row className="text-center">
          <Col>
            <h5>Shopsy</h5>
            <div>
              <a href="#home" className="text-light me-3 text-decoration-none">Home</a>
              <a href="#about" className="text-light me-3 text-decoration-none">About</a>
              <a href="#contact" className="text-light text-decoration-none">Contact</a>
            </div>
          </Col>
        </Row>
        <Row>
          <Col className="text-center mt-3">
            <small>©Shopsy. All rights reserved.</small>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
