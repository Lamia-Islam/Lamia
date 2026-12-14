"use client";

import React, { useCallback, useRef, useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import {
  ThesisGateDiagram,
  MultiRobotBeliefDiagram,
  WoundBenchmarkDiagram,
  TutorGateDiagram,
} from "@/components/projects/ProjectDiagrams";

export function FeaturedProjectsSection() {
  const { featuredProjects } = PORTFOLIO_DATA;
  const total = featuredProjects.length;
  const [active, setActive] = useState(0);
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (i: number) => setActive(((i % total) + total) % total),
    [total]
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") go(active + 1);
    if (e.key === "ArrowLeft") go(active - 1);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 50) go(dx < 0 ? active + 1 : active - 1);
    touchX.current = null;
  };

  const renderDiagram = (slug: string) => {
    switch (slug) {
      case "ndpai-driver-state-monitoring":
        return <ThesisGateDiagram />;
      case "multi-robot-search-and-rescue":
        return <MultiRobotBeliefDiagram />;
      case "synthetic-wound-segmentation-benchmarks":
        return <WoundBenchmarkDiagram />;
      case "tutor-competence-pilot":
        return <TutorGateDiagram />;
      default:
        return null;
    }
  };

  return (
    <section className="block" id="work">
      <div className="wrap">
        <div className="work-head">
          <h2 className="label">Selected work</h2>
          <div className="work-nav">
            <button
              type="button"
              className="work-arrow"
              onClick={() => go(active - 1)}
              aria-label="Previous project"
            >
              &larr;
            </button>
            <ol className="work-dots">
              {featuredProjects.map((p, i) => (
                <li key={p.slug}>
                  <button
                    type="button"
                    className={i === active ? "is-active" : undefined}
                    onClick={() => go(i)}
                    aria-label={`Show project ${i + 1}: ${p.title}`}
                    aria-current={i === active ? "true" : undefined}
                  >
                    {p.num}
                  </button>
                </li>
              ))}
            </ol>
            <button
              type="button"
              className="work-arrow"
              onClick={() => go(active + 1)}
              aria-label="Next project"
            >
              &rarr;
            </button>
          </div>
        </div>

        <div
          className="work-stage"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          aria-roledescription="carousel"
          aria-label="Selected work"
        >
        {featuredProjects.map((project, i) => (
          <article
            className="project"
            key={project.slug}
            hidden={i !== active}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${total}`}
          >
            <figure className="fig">
              {renderDiagram(project.slug)}
              <figcaption>{project.figureCaption}</figcaption>
            </figure>
            <div>
              <p className="num">{project.num}</p>
              <h3>{project.title}</h3>
              <p className="sub">{project.sub}</p>
              <p className="body">{project.body}</p>
              {project.result && (
                <p className="result">
                  <b>Result:</b> {project.result.replace(/^Result:\s*/i, "")}
                </p>
              )}
              {project.links && project.links.length > 0 && (
                <ul className="plinks">
                  {project.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
              {project.status && <p className="status">{project.status}</p>}
            </div>
          </article>
        ))}
        </div>
      </div>
    </section>
  );
}
