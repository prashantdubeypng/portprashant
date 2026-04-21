"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ExternalLink, Star, GitFork } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { HIGHLIGHTED_PROJECTS, PERSONAL } from "@/lib/data";

type Filter = "all" | "ai" | "backend" | "fullstack";

interface GHRepo {
  stargazers_count: number;
  forks_count: number;
  language: string | null;
}

const FILTERS: { label: string; value: Filter }[] = [
  { label: "All",        value: "all"      },
  { label: "AI / ML",   value: "ai"       },
  { label: "Backend",   value: "backend"  },
  { label: "Full Stack",value: "fullstack"},
];

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.06, duration: 0.35, ease: [0.4, 0, 0.2, 1] },
  }),
};

export default function Projects() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [filter,  setFilter]  = useState<Filter>("all");
  const [ghData,  setGhData]  = useState<Record<string, GHRepo>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const names = HIGHLIGHTED_PROJECTS.map(p => p.repoName);
        const results = await Promise.allSettled(
          names.map(n =>
            fetch(`https://api.github.com/repos/${PERSONAL.githubUsername}/${n}`).then(r => r.json())
          )
        );
        const data: Record<string, GHRepo> = {};
        results.forEach((r, i) => {
          if (r.status === "fulfilled" && !r.value.message) data[names[i]] = r.value;
        });
        setGhData(data);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = filter === "all"
    ? HIGHLIGHTED_PROJECTS
    : HIGHLIGHTED_PROJECTS.filter(p => p.category === filter);

  return (
    <section id="projects" className="section" ref={ref} style={{ borderBottom: "1px solid var(--border)" }}>
      <div className="container">

        {/* Header */}
        <motion.div custom={0} variants={fadeUp} initial="hidden" animate={inView ? "show" : "hidden"}>
          <span className="section-label">Projects</span>
        </motion.div>

        <motion.div
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
            marginBottom: 32,
          }}
        >
          <div>
            <h2 style={{
              fontSize: "clamp(24px, 4vw, 40px)",
              fontWeight: 800,
              letterSpacing: "-0.025em",
              lineHeight: 1.15,
              color: "var(--text-1)",
            }}>
              Things I&apos;ve built.
            </h2>
            <p style={{ fontSize: 14, color: "var(--text-3)", marginTop: 8 }}>
              Real architecture decisions. Not toy projects.
            </p>
          </div>
          <a
            href={PERSONAL.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            style={{ display: "flex", alignItems: "center", gap: 6 }}
          >
            <GithubIcon size={14} />
            View all on GitHub
          </a>
        </motion.div>

        {/* Filters */}
        <motion.div
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          style={{ display: "flex", gap: 6, marginBottom: 28, flexWrap: "wrap" }}
        >
          {FILTERS.map(f => (
            <button
              key={f.value}
              id={`filter-${f.value}`}
              onClick={() => setFilter(f.value)}
              className={`filter-tab ${filter === f.value ? "filter-tab-active" : ""}`}
            >
              {f.label}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: 16,
            }}
          >
            {filtered.map((project, i) => {
              const gh = ghData[project.repoName];
              return (
                <motion.div
                  key={project.id}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  animate="show"
                  className="card-interactive"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    minHeight: 220,
                  }}
                >
                  {/* Card body */}
                  <div style={{ padding: 20, flex: 1, display: "flex", flexDirection: "column" }}>

                    {/* Top row: title + links */}
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
                      <div style={{ flex: 1, minWidth: 0, marginRight: 12 }}>
                        {project.featured && (
                          <span className="tag tag-accent" style={{ marginBottom: 6, display: "inline-block" }}>
                            Featured
                          </span>
                        )}
                        <h3 style={{
                          fontSize: 14,
                          fontWeight: 600,
                          color: "var(--text-1)",
                          lineHeight: 1.3,
                          display: "block",
                        }}>
                          {project.name}
                        </h3>
                      </div>
                      <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                        <a
                          href={`${PERSONAL.links.github}/${project.repoName}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="GitHub"
                          style={{
                            width: 28, height: 28,
                            borderRadius: 6,
                            border: "1px solid var(--border)",
                            background: "var(--surface-2)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "var(--text-3)",
                            transition: "color 0.15s",
                          }}
                          onMouseEnter={e => (e.currentTarget.style.color = "var(--text-1)")}
                          onMouseLeave={e => (e.currentTarget.style.color = "var(--text-3)")}
                        >
                          <GithubIcon size={13} />
                        </a>
                        <a
                          href={`${PERSONAL.links.github}/${project.repoName}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Open"
                          style={{
                            width: 28, height: 28,
                            borderRadius: 6,
                            border: "1px solid var(--border)",
                            background: "var(--surface-2)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "var(--text-3)",
                            transition: "color 0.15s",
                          }}
                          onMouseEnter={e => (e.currentTarget.style.color = "var(--text-1)")}
                          onMouseLeave={e => (e.currentTarget.style.color = "var(--text-3)")}
                        >
                          <ExternalLink size={13} />
                        </a>
                      </div>
                    </div>

                    {/* Category */}
                    <span style={{ fontSize: 11, color: "var(--text-3)", marginBottom: 8, fontWeight: 500 }}>
                      {project.highlight}
                    </span>

                    {/* Description */}
                    <p style={{
                      fontSize: 12.5,
                      color: "var(--text-2)",
                      lineHeight: 1.7,
                      flex: 1,
                      marginBottom: 14,
                      display: "-webkit-box",
                      WebkitLineClamp: 4,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}>
                      {project.description}
                    </p>

                    {/* Tech row */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                      {project.tech.map(t => (
                        <span key={t} style={{
                          fontSize: 11,
                          fontFamily: "var(--font-mono, monospace)",
                          color: "var(--text-3)",
                          background: "var(--surface-2)",
                          border: "1px solid var(--border)",
                          borderRadius: 5,
                          padding: "2px 7px",
                        }}>{t}</span>
                      ))}
                    </div>
                  </div>

                  {/* Footer: GitHub stats */}
                  {!loading && gh && (
                    <div style={{
                      padding: "10px 20px",
                      borderTop: "1px solid var(--border)",
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                    }}>
                      <span style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "var(--text-3)" }}>
                        <Star size={11} />{gh.stargazers_count}
                      </span>
                      <span style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "var(--text-3)" }}>
                        <GitFork size={11} />{gh.forks_count}
                      </span>
                      {gh.language && (
                        <span style={{ fontSize: 11, color: "var(--text-3)", marginLeft: "auto", fontFamily: "monospace" }}>
                          {gh.language}
                        </span>
                      )}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* GitHub stats banner */}
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="card"
          style={{ marginTop: 24, padding: "20px 24px", display: "flex", alignItems: "center", flexWrap: "wrap", gap: 16, justifyContent: "space-between" }}
        >
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text-1)" }}>GitHub Activity</p>
            <p style={{ fontSize: 12, color: "var(--text-3)", marginTop: 2 }}>Live stats</p>
          </div>
          <img
            src={`https://github-readme-stats.vercel.app/api?username=${PERSONAL.githubUsername}&show_icons=true&theme=transparent&hide_border=true&text_color=a1a1aa&icon_color=a78bfa&title_color=ffffff&bg_color=00000000`}
            alt="GitHub Stats"
            style={{ maxWidth: "100%", height: "auto", opacity: 0.85 }}
            onError={e => { (e.target as HTMLImageElement).style.display = "none"; }}
          />
        </motion.div>

      </div>
    </section>
  );
}
