import React from "react";
import { Container } from "react-bootstrap";
import { AiFillGithub } from "react-icons/ai";
import Particle from "../Particle";
import OrgContributions from "./OrgContributions";
import organizations from "./contributionsData";

function OpenSource() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          Open Source <strong className="purple">Contributions</strong>
        </h1>
        <section className="oss-overview" aria-label="Open-source contribution overview">
          <p className="oss-overview-copy">
            I love contributing to open source because it helps me learn new skills, collaborate
            with people from around the world, and help build tools others rely on. Every
            contribution is a chance to grow and meet new people.
          </p>
          <div className="oss-overview-stats">
            <div className="oss-overview-stat">
              <strong>20+</strong>
              <span>PR contributions</span>
            </div>
            <div className="oss-overview-stat">
              <strong>100+</strong>
              <span>Reviews</span>
            </div>
          </div>
        </section>

        {organizations.map((org) => (
          <OrgContributions key={org.name} {...org} />
        ))}

        <p style={{ color: "white", marginTop: "2rem" }}>
          More contributions on GitHub — click here 👉
          <li className="social-icons">
            <a
              href="https://github.com/Salmaan-M"
              target="_blank"
              rel="noreferrer"
              className="icon-colour home-social-icons"
              aria-label="GitHub"
            >
              <AiFillGithub />
            </a>
          </li>
        </p>
      </Container>
    </Container>
  );
}

export default OpenSource;
