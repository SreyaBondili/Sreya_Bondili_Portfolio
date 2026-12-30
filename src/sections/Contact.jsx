import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";
import { PERSONAL_INFO } from "../data/portfolioData";
import "./Contact.css";

export default function Contact() {
  const { email, phone, github, linkedin } = PERSONAL_INFO.links;

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact__box">
          <div className="contact__intro">
            <span className="section-eyebrow">Contact</span>
            <h2 className="section-title">Let&apos;s connect</h2>
            <p className="section-subtitle">
              I&apos;m currently looking for entry-level software developer
              opportunities and internships. Feel free to reach out if you&apos;d
              like to discuss a role, a project, or collaborate.
            </p>
          </div>

          <div className="contact__links">
            {email ? (
              <a href={`mailto:${email}`} className="contact__item">
                <Mail size={19} className="contact__item-icon" aria-hidden="true" />
                <div>
                  <span className="contact__item-label">Email</span>
                  <span className="contact__item-value">{email}</span>
                </div>
                <ArrowUpRight size={16} className="contact__item-arrow" aria-hidden="true" />
              </a>
            ) : (
              <div className="contact__item contact__item--placeholder">
                <Mail size={19} className="contact__item-icon" aria-hidden="true" />
                <div>
                  <span className="contact__item-label">Email</span>
                  <span className="contact__item-value">
                    Add your email in <code>src/data/portfolioData.js</code>
                  </span>
                </div>
              </div>
            )}

            {phone && (
              <a href={`tel:${phone.replace(/\s+/g, "")}`} className="contact__item">
                <Phone size={19} className="contact__item-icon" aria-hidden="true" />
                <div>
                  <span className="contact__item-label">Phone</span>
                  <span className="contact__item-value">{phone}</span>
                </div>
                <ArrowUpRight size={16} className="contact__item-arrow" aria-hidden="true" />
              </a>
            )}

            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact__item"
            >
              <LinkedinIcon size={19} />
              <div>
                <span className="contact__item-label">LinkedIn</span>
                <span className="contact__item-value">Connect on LinkedIn</span>
              </div>
              <ArrowUpRight size={16} className="contact__item-arrow" aria-hidden="true" />
            </a>

            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact__item"
            >
              <GithubIcon size={19} />
              <div>
                <span className="contact__item-label">GitHub</span>
                <span className="contact__item-value">Explore my repositories</span>
              </div>
              <ArrowUpRight size={16} className="contact__item-arrow" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
