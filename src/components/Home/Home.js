import React from "react";
import { Link } from "react-router-dom";
import { AiOutlineArrowDown, AiOutlineArrowRight, AiOutlineCode } from "react-icons/ai";
import { FaReact } from "react-icons/fa";
import portrait from "../../Assets/I_am_salmaan.png";
import resume from "../../Assets/Salmaan--M_Resume.pdf";
import Home2 from "./Home2";
import Type from "./Type";

function Home() {
  return (
    <main className="portfolio-home">
      <section className="hero-section" id="home">
        <div className="hero-grid page-width">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> HELLO, I'M</p>
            <h1 className="hero-title">SALMAAN <span className="name-accent">M</span></h1>
            <div className="hero-type-wrapper"><Type /></div>
            <p className="hero-role">SOFTWARE DEVELOPER <span>&amp;</span> OPEN SOURCE CONTRIBUTOR</p>
            <p className="hero-stack">Full-stack <i /> Cloud <i /> AI</p>
            <p className="hero-intro">
              I build thoughtful digital products, scalable web experiences, and tools that make a difference.
            </p>
            <div className="hero-actions">
              <Link className="button button-gradient" to="/projects">
                View Work <AiOutlineArrowRight />
              </Link>
              <a className="button button-outline" href={resume} target="_blank" rel="noreferrer">
                <AiOutlineArrowDown /> Download Resume
              </a>
            </div>
            <div className="hero-note"><AiOutlineCode /> Currently building, learning, and contributing.</div>
          </div>

          <div className="hero-visual" aria-label="Portrait of Salmaan M">
            <div className="portrait-glow" />
            <div className="portrait-frame">
              <img src={portrait} alt="Salmaan M, full-stack developer" />
              <div className="portrait-caption">
                <span className="status-dot" />
                <span><b>Salmaan M</b><small>Full-stack developer</small></span>
              </div>
            </div>
            <div className="float-card code-card code-card-top" aria-hidden="true">
              <span className="code-prompt">{"<"} developer <span className="code-purple">{" />"}</span></span>
              <span className="code-muted">build · learn · ship</span>
            </div>
            <div className="float-card code-card code-card-bottom" aria-hidden="true">
              <span className="code-purple">const</span> ideas = <span className="code-cyan">"into reality"</span>;
            </div>
            <div className="float-card react-float" aria-hidden="true"><FaReact /></div>
            <span className="orbit-dot orbit-dot-one" />
            <span className="orbit-dot orbit-dot-two" />
          </div>
        </div>
        <a className="scroll-cue" href="#highlights" aria-label="Scroll to highlights">
          <span>SCROLL TO EXPLORE</span><AiOutlineArrowDown />
        </a>
      </section>

      <Home2 />
    </main>
  );
}

export default Home;
