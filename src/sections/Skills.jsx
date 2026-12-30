import { SKILL_CATEGORIES } from "../data/portfolioData";
import "./Skills.css";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Technical Skills</span>
          <h2 className="section-title">Tools and technologies I work with</h2>
          <p className="section-subtitle">
            Technologies I have used in coursework, personal projects, and my internship.
          </p>
        </div>

        <div className="skills__grid">
          {SKILL_CATEGORIES.map((category) => (
            <div key={category.title} className="skills__group">
              <h3 className="skills__group-title">{category.title}</h3>
              <ul className="skills__list">
                {category.items.map((item) => (
                  <li key={item} className="skills__tag">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
