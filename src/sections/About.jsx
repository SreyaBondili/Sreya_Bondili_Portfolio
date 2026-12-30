import { GraduationCap, MapPin, Compass } from "lucide-react";
import { ABOUT_PARAGRAPHS, PERSONAL_INFO } from "../data/portfolioData";
import "./About.css";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">About</span>
          <h2 className="section-title">A little about my background</h2>
        </div>

        <div className="about__grid">
          <aside className="about__facts" aria-label="Education and Focus">
            <div className="about__fact">
              <GraduationCap size={18} className="about__fact-icon" aria-hidden="true" />
              <div>
                <div className="about__fact-label">Education</div>
                <div className="about__fact-value">{PERSONAL_INFO.education.degree}</div>
                <div className="about__fact-sub">{PERSONAL_INFO.education.college}</div>
                <div className="about__fact-sub">
                  {PERSONAL_INFO.education.duration} · {PERSONAL_INFO.education.cgpa}
                </div>
              </div>
            </div>

            <div className="about__fact">
              <MapPin size={18} className="about__fact-icon" aria-hidden="true" />
              <div>
                <div className="about__fact-label">Location</div>
                <div className="about__fact-value">{PERSONAL_INFO.location}</div>
              </div>
            </div>

            <div className="about__fact">
              <Compass size={18} className="about__fact-icon" aria-hidden="true" />
              <div>
                <div className="about__fact-label">Primary Interests</div>
                <div className="about__fact-value">
                  Python & Software Development
                </div>
                <div className="about__fact-sub">
                  AI / ML, DSA, and Full-Stack Development
                </div>
              </div>
            </div>
          </aside>

          <div className="about__narrative">
            {ABOUT_PARAGRAPHS.map((paragraph, index) => (
              <p key={index} className="about__paragraph">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
