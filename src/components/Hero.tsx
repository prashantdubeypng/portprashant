"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { ExternalLink } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import Image from "next/image";
import { PERSONAL } from "@/lib/data";

const ROLES = [
  "Full Stack Developer",
  "AI / ML Engineer",
  "System Architect",
  "Backend Engineer",
];

function useTypingEffect(strings: string[], speed = 75, pause = 2000) {
  const [text,        setText]        = useState("");
  const [sIdx,        setSIdx]        = useState(0);
  const [cIdx,        setCIdx]        = useState(0);
  const [deleting,    setDeleting]    = useState(false);

  useEffect(() => {
    const cur = strings[sIdx];
    const delay = deleting ? speed / 2 : speed;
    const t = setTimeout(() => {
      if (!deleting) {
        if (cIdx < cur.length) {
          setText(cur.slice(0, cIdx + 1));
          setCIdx(c => c + 1);
        } else {
          setTimeout(() => setDeleting(true), pause);
        }
      } else {
        if (cIdx > 0) {
          setText(cur.slice(0, cIdx - 1));
          setCIdx(c => c - 1);
        } else {
          setDeleting(false);
          setSIdx(i => (i + 1) % strings.length);
        }
      }
    }, delay);
    return () => clearTimeout(t);
  }, [cIdx, deleting, sIdx, strings, speed, pause]);

  return text;
}

const fade = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.4, 0, 0.2, 1] },
  }),
};

export default function Hero() {
  const role = useTypingEffect(ROLES);

  return (
    <section
      id="hero"
      style={{
        minHeight: "100svh",
        display: "flex",
        alignItems: "center",
        paddingTop: 80,
        paddingBottom: 64,
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div className="container" style={{ width: "100%" }}>
        <div style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 48,
          flexWrap: "wrap-reverse",
        }}>

          {/* ── Left: Text ────────────────────────── */}
          <div style={{ flex: "1 1 320px", minWidth: 0 }}>

            {/* Status badge */}
            <motion.div custom={0} variants={fade} initial="hidden" animate="show">
              <span style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontSize: 12,
                fontWeight: 500,
                color: "var(--text-3)",
                marginBottom: 24,
                padding: "5px 12px",
                border: "1px solid var(--border)",
                borderRadius: 8,
                background: "var(--surface)",
              }}>
                <span className="status-dot" />
                Available for internships
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              custom={1}
              variants={fade}
              initial="hidden"
              animate="show"
              style={{
                fontSize: "clamp(40px, 6vw, 72px)",
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                color: "var(--text-1)",
                marginBottom: 16,
              }}
            >
              Prashant<br />
              <span className="accent-text">Dubey.</span>
            </motion.h1>

            {/* Typing role */}
            <motion.div
              custom={2}
              variants={fade}
              initial="hidden"
              animate="show"
              style={{
                fontSize: 18,
                fontWeight: 500,
                color: "var(--text-3)",
                marginBottom: 20,
                height: 28,
                display: "flex",
                alignItems: "center",
              }}
            >
              {role}<span className="cursor" />
            </motion.div>

            {/* Tagline */}
            <motion.p
              custom={3}
              variants={fade}
              initial="hidden"
              animate="show"
              style={{
                fontSize: 15,
                color: "var(--text-2)",
                lineHeight: 1.7,
                maxWidth: 460,
                marginBottom: 32,
              }}
            >
              {PERSONAL.tagline}
              <br />
              <span style={{ color: "var(--text-3)", fontSize: 13 }}>{PERSONAL.education}</span>
            </motion.p>

            {/* CTAs */}
            <motion.div
              custom={4}
              variants={fade}
              initial="hidden"
              animate="show"
              style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 32 }}
            >
              <a href="#projects" id="hero-view-projects" className="btn-primary">
                View Projects <ArrowRight size={14} />
              </a>
              <a
                href={PERSONAL.resumeUrl}
                id="hero-download-resume"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <Download size={14} />
                Resume
              </a>
              <a href="#contact" id="hero-contact" className="btn-secondary">
                Contact
              </a>
            </motion.div>

            {/* Social icons */}
            <motion.div
              custom={5}
              variants={fade}
              initial="hidden"
              animate="show"
              style={{ display: "flex", gap: 8 }}
            >
              {[
                { href: PERSONAL.links.github,   Icon: GithubIcon,   label: "GitHub"   },
                { href: PERSONAL.links.linkedin, Icon: LinkedinIcon, label: "LinkedIn" },
                { href: PERSONAL.links.leetcode, Icon: ExternalLink,  label: "LeetCode" },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 8,
                    border: "1px solid var(--border)",
                    background: "var(--surface)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--text-3)",
                    transition: "border-color 0.15s ease, color 0.15s ease",
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--border-2)";
                    (e.currentTarget as HTMLElement).style.color = "var(--text-1)";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                    (e.currentTarget as HTMLElement).style.color = "var(--text-3)";
                  }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </motion.div>
          </div>

          {/* ── Right: Avatar ──────────────────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            style={{ flexShrink: 0 }}
          >
            <div style={{ position: "relative" }}>
              <div className="avatar-frame">
                <Image
                  src="/avatar.png"
                  alt="Prashant Dubey"
                  fill
                  sizes="220px"
                  className="object-cover"
                  priority
                />
              </div>
              {/* Subtle available badge */}
              <span style={{
                position: "absolute",
                bottom: 8,
                right: -8,
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "5px 10px",
                borderRadius: 8,
                fontSize: 11,
                fontWeight: 500,
                color: "var(--green)",
                background: "var(--surface)",
                border: "1px solid var(--border)",
              }}>
                <span className="status-dot" />
                Open to work
              </span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
