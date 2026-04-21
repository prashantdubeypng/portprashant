"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Briefcase } from "lucide-react";
import { EXPERIENCE } from "@/lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.4, ease: [0.4, 0, 0.2, 1] },
  }),
};

export default function Experience() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="section" ref={ref} style={{ borderBottom: "1px solid var(--border)" }}>
      <div className="container">

        <motion.div custom={0} variants={fadeUp} initial="hidden" animate={inView ? "show" : "hidden"}>
          <span className="section-label">Experience</span>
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
            marginBottom: 48,
          }}
        >
          Where I&apos;ve shipped value.
        </motion.h2>

        {/* Timeline */}
        <div style={{ position: "relative", paddingLeft: 56 }}>
          <div className="timeline-line" />

          {EXPERIENCE.map((exp, i) => (
            <motion.div
              key={i}
              custom={i + 2}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
              style={{ position: "relative", paddingBottom: 32 }}
            >
              {/* Dot */}
              <div className="timeline-dot" style={{ position: "absolute", left: -56, top: 0 }}>
                <Briefcase size={16} />
              </div>

              <div className="card" style={{ padding: 24 }}>
                {/* Header */}
                <div style={{ marginBottom: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4, flexWrap: "wrap" }}>
                    <h3 style={{ fontSize: 15, fontWeight: 600, color: "var(--text-1)" }}>{exp.role}</h3>
                    <span className="tag tag-accent">{exp.type}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ fontSize: 13, fontWeight: 500, color: "var(--text-2)" }}>{exp.company}</span>
                    <span style={{ fontSize: 12, color: "var(--text-3)" }}>{exp.period}</span>
                  </div>
                </div>

                <p style={{ fontSize: 13.5, color: "var(--text-2)", lineHeight: 1.7, marginBottom: 16 }}>
                  {exp.description}
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {exp.tech.map(t => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Open-to-work card */}
          <motion.div
            custom={EXPERIENCE.length + 2}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            style={{ position: "relative" }}
          >
            <div className="timeline-dot" style={{ position: "absolute", left: -56, top: 0, borderColor: "rgba(74,222,128,0.3)" }}>
              <span className="status-dot" />
            </div>
            <div className="card" style={{
              padding: 24,
              borderColor: "rgba(74,222,128,0.15)",
              background: "rgba(74,222,128,0.03)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text-1)" }}>Currently available</span>
                <span className="tag" style={{ borderColor: "rgba(74,222,128,0.3)", color: "var(--green)", background: "rgba(74,222,128,0.08)" }}>
                  Open
                </span>
              </div>
              <p style={{ fontSize: 13.5, color: "var(--text-2)", lineHeight: 1.7, marginBottom: 16 }}>
                Actively looking for internships in Full Stack, Backend, or AI/ML roles. Available immediately, remote or hybrid.
              </p>
              <a
                href="#contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 13,
                  fontWeight: 500,
                  color: "var(--green)",
                  textDecoration: "none",
                  transition: "opacity 0.15s",
                }}
                onMouseEnter={e => (e.currentTarget.style.opacity = "0.7")}
                onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
              >
                Get in touch <ArrowRight size={13} />
              </a>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
