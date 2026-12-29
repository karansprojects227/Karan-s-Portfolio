"use client";

import { useEffect, useRef } from "react";
import styles from "./about.module.css";

/** Keep scroll-driven DOM updates local to the timeline, not the full About page. */
export default function JourneyTimeline({ milestones }) {
  const timelineRef = useRef(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    const dots = Array.from(timeline.querySelectorAll(`.${styles.timelineDot}`));
    let frame = 0;

    function updateProgress() {
      frame = 0;
      const bounds = timeline.getBoundingClientRect();
      // A milestone is reached when its dot crosses the reading line.
      const readingLine = window.innerHeight * 0.57;
      const progress = Math.max(0, Math.min(1, (readingLine - bounds.top) / Math.max(bounds.height, 1)));
      timeline.style.setProperty("--journey-progress", progress.toFixed(4));

      dots.forEach((dot) => {
        const dotBounds = dot.getBoundingClientRect();
        dot.dataset.active = String(dotBounds.top + dotBounds.height / 2 <= readingLine);
      });
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateProgress);
    }

    // Passive scroll listener and a single rAF update per frame.
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <ol
      ref={timelineRef}
      className={styles.timeline}
      aria-label="Career and education milestones"
    >
      {milestones.map((milestone, index) => (
        <li
          className={`${styles.timelineItem} ${index % 2 ? styles.timelineRight : styles.timelineLeft}`}
          key={`${milestone.date}-${milestone.title}`}
        >
          <span className={styles.timelineDot} aria-hidden="true" />
          <article className={`${styles.timelineCard} ${milestone.current ? styles.currentCard : ""}`}>
            <div className={styles.timelineMeta}>
              <span className={styles.timelineDate}>{milestone.date}</span>
              <span className={styles.timelinePhase}>{milestone.phase}</span>
            </div>
            <h3>{milestone.title}</h3>
            <p>{milestone.description}</p>
          </article>
        </li>
      ))}
    </ol>
  );
}
