"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ACHIEVEMENTS } from "@/lib/data";

// Emoji-free achievement titles with descriptions
const CLEAN_ACHIEVEMENTS = [
  { title: "Pull Shark ×2",          desc: "Opened pull requests that got merged — repeatedly.",      label: "Collaboration"   },
  { title: "YOLO",                   desc: "Merged a pull request without a review. Shipped it.",     label: "Decisiveness"    },
  { title: "Quickdraw",              desc: "Closed an issue or PR within 5 minutes of opening.",       label: "Speed"           },
  { title: "Pair Extraordinaire",    desc: "Co-authored commits on merged pull requests.",             label: "Teamwork"        },
];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.4, ease: [0.4, 0, 0.2, 1] },
  }),
};

export default function Achievements() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="achievements" className="section" ref={ref} style={{ borderBottom: "1px solid var(--border)" }}>
      <div className="container">

        <motion.div custom={0} variants={fadeUp} initial="hidden" animate={inView ? "show" : "hidden"}>
          <span className="section-label">GitHub Achievements</span>
        </motion.div>

        <motion.h2
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          style={{
            fontSize: "clamp(24px, 4vw, 40px)",
            fontWeight: 800,
            letterSpacing: "-0.025em",
            lineHeight: 1.15,
            color: "var(--text-1)",
            marginBottom: 40,
          }}
        >
          Earned, not listed.
        </motion.h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: 12,
        }}>
          {CLEAN_ACHIEVEMENTS.map((ach, i) => (
            <motion.div
              key={ach.title}
              custom={i + 2}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
              className="card"
              style={{ padding: 20 }}
              whileHover={{ y: -2, transition: { duration: 0.15 } }}
            >
              <span className="tag tag-accent" style={{ marginBottom: 12, display: "inline-block" }}>
                {ach.label}
              </span>
              <h3 style={{ fontSize: 14, fontWeight: 600, color: "var(--text-1)", marginBottom: 8 }}>{ach.title}</h3>
              <p style={{ fontSize: 12, color: "var(--text-3)", lineHeight: 1.65 }}>{ach.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Contribution chart */}
        <motion.div
          custom={6}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="card"
          style={{ marginTop: 20, padding: 20, textAlign: "center" }}
        >
          <img
            src="https://ghchart.rshah.org/a78bfa/prashantdubeypng"
            alt="GitHub Contribution Chart"
            style={{ width: "100%", height: "auto", opacity: 0.7 }}
            onError={e => { (e.target as HTMLImageElement).style.display = "none"; }}
          />
          <p style={{ fontSize: 11, color: "var(--text-3)", marginTop: 10 }}>GitHub contribution activity</p>
        </motion.div>

      </div>
    </section>
  );
}
