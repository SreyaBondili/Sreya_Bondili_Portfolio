import { Award, ExternalLink } from "lucide-react";
import { CERTIFICATIONS } from "../data/portfolioData";
import "./Certifications.css";

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Certifications</span>
          <h2 className="section-title">Verified learning</h2>
        </div>

        <div className="cert__grid">
          {CERTIFICATIONS.map((cert) => (
            <article key={cert.name} className="cert__card">
              <div className="cert__icon">
                <Award size={20} aria-hidden="true" />
              </div>
              <div className="cert__body">
                <h3 className="cert__name">{cert.name}</h3>
                <p className="cert__issuer">{cert.issuer}</p>
                {cert.details && <p className="cert__details">{cert.details}</p>}
                {cert.verificationUrl && (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert__verify"
                  >
                    Verify Certificate
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
