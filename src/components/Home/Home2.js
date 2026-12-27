import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AiOutlineArrowRight,
  AiOutlineArrowUp,
  AiOutlineCode,
  AiOutlineMail,
} from "react-icons/ai";
import { BsArrowUpRight } from "react-icons/bs";
import {
  FaCloud,
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaLinkedinIn,
  FaNodeJs,
  FaReact,
  FaTwitter,
} from "react-icons/fa";
import { SiExpress, SiMongodb, SiNextdotjs } from "react-icons/si";
import BorderBeam from "../BorderBeam";
import aboutImage from "../../Assets/About me.png";
import atsImage from "../../Assets/Projects/ai-ra.png";
import constitutionImage from "../../Assets/Projects/cc.png";
import gigflowImage from "../../Assets/Projects/gigf.png";

const stats = [
  { value: 40, suffix: "+", label: "Projects completed" },
  { value: 1200, suffix: "+", label: "Git commits" },
  { value: 150, suffix: "+", label: "Open-source contributions" },
  { value: 6, suffix: "+", label: "Months experience" },
];

const technologies = [
  { name: "React", icon: <FaReact /> },
  { name: "Node.js", icon: <FaNodeJs /> },
  { name: "Express", icon: <SiExpress /> },
  { name: "MongoDB", icon: <SiMongodb /> },
  { name: "Next.js", icon: <SiNextdotjs /> },
  { name: "Cloud", icon: <FaCloud /> },
  { name: "Docker", icon: <FaDocker /> },
  { name: "Git", icon: <FaGitAlt /> },
];

const experiences = [
  {
    title: "Open Source Contributor",
    organization: "Meshery",
    duration: "April 2026 – Present",
    tags: ["CNCF", "FOSS"],
    description: "Contributed bug fixes, UI enhancements, and CI/CD workflow improvements to Meshery (CNCF) and Layer5 projects.",
  },
  {
    title: "Open Source Contributor",
    organization: "FOSSASIA",
    duration: "Jan 2026 – Present",
    tags: ["React", "Go", "CI/CD"],
    description: "Submitted pull requests improving bug fixes, documentation, contributor onboarding, and CI/CD workflows.",
  },
];

const projects = [
  {
    name: "ATS Genius",
    image: atsImage,
    description: "An AI-powered resume analyzer helping job seekers optimize for applicant tracking systems.",
    tech: ["React", "AI", "Puter"],
    github: "https://github.com/Salmaan-M/ai-resume-analyzer",
  },
  {
    name: "Constitution Connect",
    image: constitutionImage,
    description: "A MERN platform making the Indian Constitution more engaging through interactive learning.",
    tech: ["MongoDB", "Express", "React"],
    github: "https://github.com/Salmaan-M/constitution-connect",
  },
  {
    name: "GigFlow",
    image: gigflowImage,
    description: "A freelance marketplace connecting people who post gigs with the people ready to take them on.",
    tech: ["MERN", "REST API", "Web"],
    github: "https://github.com/Salmaan-M/GigFlow",
    live: "https://gigflow-official.onrender.com/",
  },
];

function CountUp({ value, start }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return undefined;
    const duration = 1400;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * eased));
      if (progress < 1) frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [start, value]);

  return count.toLocaleString("en-US");
}

function StatsBar() {
  const [started, setStarted] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    const element = statsRef.current;
    if (!element) return undefined;
    if (!("IntersectionObserver" in window)) {
      setStarted(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="stats-section page-width" id="highlights" aria-label="Career highlights">
      <div className="stats-panel" ref={statsRef}>
        {stats.map((stat, index) => (
          <div className="stat-item" key={stat.label}>
            <div className="stat-value">
              <CountUp value={stat.value} start={started} />
              {stat.suffix}
              {index === 0 && <AiOutlineArrowUp className="stat-arrow" aria-hidden="true" />}
            </div>
            <p>{stat.label}</p>
          </div>
        ))}
        <BorderBeam size={150} duration={13} delay={-3} intensity="medium" />
      </div>
    </section>
  );
}

function Home2() {
  useEffect(() => {
    const elements = document.querySelectorAll(".portfolio-home .reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <StatsBar />

      <section className="home-about-block page-width section-spacing" id="about">
        <div className="about-copy reveal">
          <p className="section-kicker">A LITTLE ABOUT ME</p>
          <h2 className="section-title">LET ME INTRODUCE <span>MYSELF</span></h2>
          <p className="section-description">
            I’m a software developer with skills in full-stack development, cloud technologies, and AI.
            I’m passionate about crafting scalable web solutions and building robust applications
            with React.js, Node.js, Express, and cloud-native technologies.
          </p>
          <div className="tech-pills" aria-label="Technology stack">
            {technologies.map((technology) => (
              <span
                className="tech-pill"
                key={technology.name}
                title={technology.name}
                aria-label={technology.name}
              >
                {technology.icon}
              </span>
            ))}
          </div>
          <Link className="text-link" to="/about">
            Learn more about me <AiOutlineArrowRight />
          </Link>
        </div>
        <div className="about-visual reveal">
          <div className="about-image-glow" />
          <div className="about-image-frame">
            <img src={aboutImage} alt="Salmaan working on a software project" />
          </div>
          <div className="about-badge about-badge-github" aria-hidden="true"><FaGithub /></div>
          <div className="about-badge about-badge-code" aria-hidden="true"><AiOutlineCode /></div>
        </div>
      </section>

      <section className="experience-section page-width section-spacing" id="experience">
        <div className="section-heading reveal">
          <p className="section-kicker">BUILDING IN THE OPEN</p>
          <h2 className="section-title">PROFESSIONAL <span>EXPERIENCE</span></h2>
          <p className="section-description">Growing through collaboration, contribution, and shipping useful work.</p>
        </div>
        <div className="timeline">
          {experiences.map((experience, index) => (
            <article className="experience-card reveal" key={experience.organization}>
              <span className="timeline-node" aria-hidden="true" />
              <div className="experience-topline">
                <div>
                  <h3>{experience.title} <span>• {experience.organization}</span></h3>
                  <p className="experience-date">{experience.duration}</p>
                </div>
                <div className="experience-tags">
                  {experience.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </div>
              <p className="experience-description">{experience.description}</p>
              <BorderBeam
                size={92}
                duration={12}
                delay={index * -3}
                intensity="subtle"
              />
            </article>
          ))}
        </div>
      </section>

      <section className="work-section page-width section-spacing" id="projects">
        <div className="work-heading reveal">
          <div>
            <p className="section-kicker">A FEW THINGS I’VE BUILT</p>
            <h2 className="section-title">FEATURED <span>WORK</span></h2>
          </div>
          <Link className="text-link" to="/projects">
            All projects <AiOutlineArrowRight />
          </Link>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className="project-preview reveal" key={project.name}>
              <div className="project-thumb">
                <div className="project-image-shell">
                  <img src={project.image} alt={`${project.name} project preview`} />
                  <span className="project-image-fade" aria-hidden="true" />
                </div>
              </div>
              <div className="project-info">
                <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="project-title">{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noreferrer">
                    <FaGithub /> GitHub
                  </a>
                  {project.live ? (
                    <a href={project.live} target="_blank" rel="noreferrer">
                      <BsArrowUpRight /> Live Demo
                    </a>
                  ) : (
                    <Link to="/projects"><BsArrowUpRight /> Details</Link>
                  )}
                </div>
              </div>
              <BorderBeam
                size={100}
                duration={11}
                delay={index * -2.5}
                intensity="medium"
              />
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section page-width section-spacing" id="contact">
        <div className="contact-banner reveal">
          <span className="contact-spark contact-spark-one" aria-hidden="true">✦</span>
          <span className="contact-spark contact-spark-two" aria-hidden="true">✧</span>
          <p className="section-kicker">HAVE A GOOD ONE IN MIND?</p>
          <h2>LET’S BUILD SOMETHING<br /><span>EXTRAORDINARY</span></h2>
          <a className="button button-gradient contact-button" href="mailto:salmaansalmaan114@gmail.com">
            Start a conversation <AiOutlineArrowRight />
          </a>
          <div className="social-links" aria-label="Social links">
            <a href="https://github.com/Salmaan-M" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/salmaan-m/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
            <a href="mailto:salmaansalmaan114@gmail.com" aria-label="Email"><AiOutlineMail /></a>
            <a href="https://x.com/Salmaan_dev" target="_blank" rel="noreferrer" aria-label="X"><FaTwitter /></a>
          </div>
          <p className="availability-note">Open to full-time roles &amp; collaborations</p>
          <BorderBeam size={180} duration={10} delay={-4} intensity="hero" />
        </div>
      </section>
    </>
  );
}

export default Home2;
