import { ArrowRight, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";
import { PERSONAL_INFO } from "../data/portfolioData";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div className="hero__content reveal">
          <p className="hero__status">
            <span className="hero__status-dot" aria-hidden="true" />
            {PERSONAL_INFO.availability}
          </p>

          <h1 className="hero__name">{PERSONAL_INFO.name}</h1>
          <p className="hero__headline">{PERSONAL_INFO.role}</p>
          <p className="hero__tagline">{PERSONAL_INFO.tagline}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn-primary">
              Explore My Work
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a
              href="/assets/Sreya_Bondili_Resume.pdf"
              download="Sreya_Bondili_Resume.pdf"
              className="btn btn-secondary"
            >
              <Download size={17} aria-hidden="true" />
              Download Resume
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get in Touch
            </a>
          </div>

          <div className="hero__socials">
            <a
              href={PERSONAL_INFO.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-link"
              aria-label="GitHub Profile"
            >
              <GithubIcon size={18} />
              <span>GitHub</span>
            </a>
            <span className="hero__social-sep" aria-hidden="true">
              /
            </span>
            <a
              href={PERSONAL_INFO.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-link"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon size={18} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="hero__media reveal">
          <div className="hero__portrait-frame">
            <img
              src="/assets/profile.jpg"
              alt="Sreya Bondili"
              className="hero__portrait-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
