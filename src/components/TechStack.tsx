"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { TECH_STACK } from "@/lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.4, ease: [0.4, 0, 0.2, 1] },
  }),
};

export default function TechStack() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="stack" className="section" ref={ref} style={{ borderBottom: "1px solid var(--border)" }}>
      <div className="container">

        <motion.div custom={0} variants={fadeUp} initial="hidden" animate={inView ? "show" : "hidden"}>
          <span className="section-label">Tech Stack</span>
        </motion.div>

        <motion.div
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          style={{ marginBottom: 48 }}
        >
          <h2 style={{
            fontSize: "clamp(24px, 4vw, 40px)",
            fontWeight: 800,
            letterSpacing: "-0.025em",
            lineHeight: 1.15,
            color: "var(--text-1)",
          }}>
            Tools I actually use.
          </h2>
          <p style={{ fontSize: 14, color: "var(--text-3)", marginTop: 10 }}>
            Not a keyword list. Every item here has a real project behind it.
          </p>
        </motion.div>

        <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
          {Object.entries(TECH_STACK).map(([category, skills], catIdx) => (
            <motion.div
              key={category}
              custom={catIdx + 2}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
            >
              {/* Category row */}
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 12,
              }}>
                <span style={{
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "var(--text-3)",
                  minWidth: 80,
                }}>
                  {category}
                </span>
                <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
              </div>

              {/* Badges */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {skills.map((skill) => (
                <span key={skill.name} className="skill-badge">
                  <span style={{
                    fontSize: 10,
                    fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)",
                    fontWeight: 600,
                    letterSpacing: "0.02em",
                    color: "var(--text-3)",
                    minWidth: 18,
                    textAlign: "center",
                  }}>{skill.icon}</span>
                  {skill.name}
                </span>
              ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
