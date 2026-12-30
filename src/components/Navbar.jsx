import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, PERSONAL_INFO } from "../data/portfolioData";
import "./Navbar.css";

export default function Navbar({ activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="container navbar__inner">
        <a href="#home" className="navbar__brand" aria-label="Sreya Bondili Home">
          {PERSONAL_INFO.name}
        </a>

        <nav className="navbar__links" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`navbar__link ${
                activeSection === link.id ? "navbar__link--active" : ""
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <a href="#contact" className="btn btn-primary navbar__cta">
            Get in Touch
          </a>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="navbar__mobile" aria-label="Mobile Navigation">
          <div className="container navbar__mobile-inner">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`navbar__mobile-link ${
                  activeSection === link.id ? "navbar__mobile-link--active" : ""
                }`}
                onClick={handleLinkClick}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="btn btn-primary navbar__mobile-cta"
              onClick={handleLinkClick}
            >
              Get in Touch
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
