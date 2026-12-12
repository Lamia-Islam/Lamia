import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import {
  GitHubIcon,
  GoogleScholarIcon,
  LinkedInIcon,
  MailIcon,
  OrcidIcon,
} from "@/components/ui/academic-icons";

export function HeroSection() {
  const { profile } = PORTFOLIO_DATA;
  const { socialLinks } = profile;

  const icons = [
    { label: "Email", href: socialLinks.email, Icon: MailIcon, external: false },
    { label: "Google Scholar", href: socialLinks.scholar, Icon: GoogleScholarIcon, external: true },
    { label: "ORCID", href: socialLinks.orcid, Icon: OrcidIcon, external: true },
    { label: "LinkedIn", href: socialLinks.linkedin, Icon: LinkedInIcon, external: true },
    { label: "GitHub", href: socialLinks.github, Icon: GitHubIcon, external: true },
  ];

  return (
    <header className="hero" id="top">
      <div className="wrap">
        <p className="kicker">
          <span className="dot" aria-hidden="true"></span>
          {profile.location} · Open to PhD positions for 2027
        </p>
        <h1>Lamia Islam</h1>
      </div>
      <div className="wrap">
        <div className="band" role="presentation"></div>
        <div className="meta">
          <div className="meta-id">
            <strong>{profile.headline}</strong>
            <br />
            {profile.subline}
            <ul className="hero-icons">
              {icons.map(({ label, href, Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    title={label}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <Icon className="hero-icon" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {profile.currently && profile.currently.length > 0 && (
            <div className="now">
              <p className="now-label">Currently</p>
              <ul>
                {profile.currently.map((c, i) => (
                  <li key={i}>
                    <b>{c.role}</b>
                    <span>{c.org}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="hero-actions">
            <a className="btn" href={profile.cvPath} target="_blank" rel="noopener noreferrer">
              Download CV
            </a>
            <a className="btn btn-ghost" href="#work">
              See the work
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
