"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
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
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  const go = useCallback(
    (i: number) => {
      const el = trackRef.current;
      if (!el) return;
      const idx = Math.max(0, Math.min(total - 1, i));
      el.scrollTo({ left: idx * el.clientWidth, behavior: "smooth" });
    },
    [total]
  );

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const onScroll = () => {
      setActive(Math.round(el.scrollLeft / el.clientWidth));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  // Track takes the height of the slide in view, so shorter projects leave no gap.
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const fit = () => {
      const slide = el.children[active] as HTMLElement | undefined;
      if (slide) el.style.height = `${slide.offsetHeight}px`;
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [active]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(active + 1);
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(active - 1);
    }
  };

  // Mouse drag on desktop; touch devices use native swipe scrolling.
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    drag.current = { x: e.clientX, left: el.scrollLeft, moved: false };
    el.classList.add("is-dragging");
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const el = trackRef.current;
    if (!drag.current || !el) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    el.scrollLeft = drag.current.left - dx;
  };

  const endDrag = (e: React.PointerEvent) => {
    const el = trackRef.current;
    if (!drag.current || !el) return;
    const dx = e.clientX - drag.current.x;
    const start = Math.round(drag.current.left / el.clientWidth);
    el.classList.remove("is-dragging");
    drag.current = null;
    if (Math.abs(dx) > el.clientWidth * 0.12) go(dx < 0 ? start + 1 : start - 1);
    else go(start);
  };

  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current?.moved) e.preventDefault();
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
            <span className="work-count" aria-live="polite">
              {active + 1} / {total}
            </span>
            <button
              type="button"
              className="work-arrow"
              onClick={() => go(active - 1)}
              disabled={active === 0}
              aria-label="Previous project"
            >
              &larr;
            </button>
            <button
              type="button"
              className="work-arrow"
              onClick={() => go(active + 1)}
              disabled={active === total - 1}
              aria-label="Next project"
            >
              &rarr;
            </button>
          </div>
        </div>

        <div
          className="work-track"
          ref={trackRef}
          tabIndex={0}
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          onClickCapture={onClickCapture}
          aria-roledescription="carousel"
          aria-label="Selected work"
        >
          {featuredProjects.map((project, i) => (
            <article
              className="project work-slide"
              key={project.slug}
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
                          draggable={false}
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

        <ol className="work-dots" aria-label="Choose project">
          {featuredProjects.map((p, i) => (
            <li key={p.slug}>
              <button
                type="button"
                className={i === active ? "is-active" : undefined}
                onClick={() => go(i)}
                aria-label={`Show project ${i + 1}: ${p.title}`}
                aria-current={i === active ? "true" : undefined}
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
