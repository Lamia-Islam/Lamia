import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";

export function ExperienceEducationSection() {
  const { experience, education, service } = PORTFOLIO_DATA;

  return (
    <section className="block" id="experience">
      <div className="wrap grid">
        <h2 className="label">Experience</h2>
        <div>
          <ol className="timeline">
            {experience.map((exp, idx) => (
              <li key={idx} className={exp.current ? "is-current" : undefined}>
                <span className="tl-mark" aria-hidden="true"></span>
                <div className="tl-period">
                  {exp.period}
                  {exp.current && <span className="tl-now">Now</span>}
                </div>
                <div className="tl-body">
                  <h3>{exp.role}</h3>
                  <p className="tl-org">{exp.org}</p>
                  {exp.detail && <p className="tl-detail">{exp.detail}</p>}
                </div>
              </li>
            ))}
          </ol>

          <div className="cv">
            <div>
              <h3>Education</h3>
              <dl>
                {education.map((edu, idx) => (
                  <div className="row" key={idx}>
                    <dt>
                      {edu.degree}
                      <span>{edu.institution}</span>
                    </dt>
                    <dd>{edu.period}</dd>
                  </div>
                ))}
              </dl>
            </div>
            {service && service.length > 0 && (
              <div>
                <h3>Service and leadership</h3>
                <dl>
                  {service.map((srv, idx) => (
                    <div className="row" key={idx}>
                      <dt>
                        {srv.role}
                        <span>{srv.venue}</span>
                      </dt>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
