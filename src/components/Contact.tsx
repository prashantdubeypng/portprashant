"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, ArrowRight } from "lucide-react";
import { ExternalLink } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { PERSONAL } from "@/lib/data";

const LINKS = [
  { label: "GitHub",   sub: "Source code",        href: PERSONAL.links.github,   Icon: GithubIcon   },
  { label: "LinkedIn", sub: "Professional",        href: PERSONAL.links.linkedin, Icon: LinkedinIcon },
  { label: "Kaggle",   sub: "Data science",        href: PERSONAL.links.kaggle,   Icon: ExternalLink },
  { label: "LeetCode", sub: "Problem solving",     href: PERSONAL.links.leetcode, Icon: ExternalLink },
];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.4, ease: [0.4, 0, 0.2, 1] },
  }),
};

export default function Contact() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="section" ref={ref}>
      <div className="container">

        <motion.div custom={0} variants={fadeUp} initial="hidden" animate={inView ? "show" : "hidden"}>
          <span className="section-label">Contact</span>
        </motion.div>

        {/* Main CTA */}
        <motion.div
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="card"
          style={{
            padding: "48px 40px",
            marginBottom: 24,
            textAlign: "center",
            borderColor: "var(--border-2)",
          }}
        >
          <h2 style={{
            fontSize: "clamp(28px, 5vw, 52px)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
            color: "var(--text-1)",
            marginBottom: 16,
          }}>
            Want to work<br />
            <span className="accent-text">with me?</span>
          </h2>

          <p style={{
            fontSize: 15,
            color: "var(--text-2)",
            lineHeight: 1.7,
            maxWidth: 440,
            margin: "0 auto 32px",
          }}>
            Looking for internships and open-source collaborations.
            If you&apos;re building something ambitious, let&apos;s talk.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center", marginBottom: 24 }}>
            <a
              href={`mailto:${PERSONAL.email}`}
              id="contact-email-cta"
              className="btn-primary"
            >
              <Mail size={15} />
              Send an email
            </a>
            <a
              href={PERSONAL.links.linkedin}
              id="contact-linkedin-cta"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <LinkedinIcon size={15} />
              Connect on LinkedIn
            </a>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            <span className="status-dot" />
            <span style={{ fontSize: 12, color: "var(--text-3)" }}>Available · Remote or Hybrid</span>
          </div>
        </motion.div>

        {/* Social grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: 10,
        }}>
          {LINKS.map((link, i) => (
            <motion.a
              key={link.label}
              custom={i + 2}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="card"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "14px 16px",
                textDecoration: "none",
                cursor: "pointer",
              }}
              whileHover={{ y: -2, transition: { duration: 0.15 } }}
            >
              <div style={{
                width: 34, height: 34,
                borderRadius: 8,
                background: "var(--surface-2)",
                border: "1px solid var(--border-2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--text-3)",
                flexShrink: 0,
              }}>
                <link.Icon size={16} />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-1)" }}>{link.label}</div>
                <div style={{ fontSize: 11, color: "var(--text-3)" }}>{link.sub}</div>
              </div>
              <ArrowRight size={13} style={{ marginLeft: "auto", color: "var(--text-3)" }} />
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
}
