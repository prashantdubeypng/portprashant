"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { PERSONAL } from "@/lib/data";

const STATS = [
  { value: "10+", label: "Projects" },
  { value: "4",   label: "Achievements" },
  { value: "6+",  label: "Tech stacks" },
  { value: "1",   label: "Internship" },
];

const FOCUS = [
  {
    title: "AI / ML Systems",
    desc:  "Neural networks from scratch, behavioral ML, LLM agents. Beyond Jupyter notebooks.",
  },
  {
    title: "Full-Stack Engineering",
    desc:  "Java & Spring Boot backends, React frontends, REST and real-time APIs.",
  },
  {
    title: "Distributed Systems",
    desc:  "Redis caching, rate limiting, message queues, microservice orchestration.",
  },
  {
    title: "System Design",
    desc:  "CAP theorem, load balancing, sharding, circuit breakers — built for failure.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.4, ease: [0.4, 0, 0.2, 1] },
  }),
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="section" ref={ref} style={{ borderBottom: "1px solid var(--border)" }}>
      <div className="container">

        {/* Label */}
        <motion.div custom={0} variants={fadeUp} initial="hidden" animate={inView ? "show" : "hidden"}>
          <span className="section-label">About</span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          style={{
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 800,
            letterSpacing: "-0.025em",
            lineHeight: 1.15,
            marginBottom: 48,
            color: "var(--text-1)",
          }}
        >
          Not a student waiting to graduate.<br />
          <span className="accent-text">A builder shipping now.</span>
        </motion.h2>

        {/* Two-column grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 32,
        }}
          className="grid-cols-1 lg:grid-cols-2-custom"
        >
          {/* Bio */}
          <motion.div
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
          >
            <div className="card" style={{ padding: 28, marginBottom: 16 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {[
                  "Third-year CSE at Central University of Jharkhand. While others finish assignments, I'm shipping production systems.",
                  "I engineer full-stack applications with Java & Spring Boot backends and React frontends. My AI work extends far beyond tutorials — behavioral ML, neural nets from scratch, LLM pipelines.",
                  "My projects have rate limiting, Redis caching, WebRTC signaling, and Kubernetes orchestration. That's the bar I hold myself to.",
                ].map((para, i) => (
                  <p key={i} style={{ fontSize: 14, color: "var(--text-2)", lineHeight: 1.75 }}>
                    {para}
                  </p>
                ))}
                <p style={{ fontSize: 12, color: "var(--text-3)", borderTop: "1px solid var(--border)", paddingTop: 14, marginTop: 4 }}>
                  {PERSONAL.education}
                </p>
              </div>
            </div>

            {/* Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
              {STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  custom={3 + i}
                  variants={fadeUp}
                  initial="hidden"
                  animate={inView ? "show" : "hidden"}
                  className="card"
                  style={{ padding: "12px 10px", textAlign: "center" }}
                >
                  <div style={{ fontSize: 20, fontWeight: 800, color: "var(--text-1)", letterSpacing: "-0.02em" }}>{s.value}</div>
                  <div style={{ fontSize: 10, color: "var(--text-3)", marginTop: 2, fontWeight: 500 }}>{s.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Focus areas */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, alignContent: "start" }}>
            {FOCUS.map((area, i) => (
              <motion.div
                key={area.title}
                custom={2 + i}
                variants={fadeUp}
                initial="hidden"
                animate={inView ? "show" : "hidden"}
                className="card"
                style={{ padding: 20 }}
              >
                <h3 style={{ fontSize: 13, fontWeight: 600, color: "var(--text-1)", marginBottom: 8 }}>{area.title}</h3>
                <p style={{ fontSize: 12, color: "var(--text-3)", lineHeight: 1.65 }}>{area.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
