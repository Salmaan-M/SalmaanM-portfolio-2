import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";
import Github from "./Github";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import aboutImage from "../../Assets/About me.png";
import Toolstack from "./Toolstack";

function About() {
  return (
    <Container fluid className="about-section">
      <Particle />
      <Container>
        <Row className="about-page-intro align-items-center">
          <Col md={7} className="about-page-copy">
            <h1 className="about-page-heading">
              About <strong className="purple">Me</strong>
            </h1>
            <Aboutcard />
          </Col>
          <Col md={5} className="about-page-visual">
            <img src={aboutImage} alt="About Salmaan M" className="img-fluid" />
          </Col>
        </Row>
        <h1 className="project-heading">
          Professional <strong className="purple">Skillset </strong>
        </h1>

        <Techstack />

        <h1 className="project-heading">
          <strong className="purple">Tools</strong> I use
        </h1>
        <Toolstack />

        <Github />
      </Container>
    </Container>
  );
}

export default About;
