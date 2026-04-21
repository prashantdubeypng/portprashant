"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SYSTEM_DESIGN_SKILLS } from "@/lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.07, duration: 0.4, ease: [0.4, 0, 0.2, 1] },
  }),
};

const CODE = `// Redis token bucket — 100 req/min per user
@Component
public class RateLimitFilter implements GatewayFilter {

  private final RedisTemplate<String, Long> redis;

  @Override
  public Mono<Void> filter(ServerWebExchange exchange,
                            GatewayFilterChain chain) {
    String userId = exchange.getRequest()
        .getHeaders().getFirst("X-User-Id");

    Long tokens = redis.opsForValue().decrement(userId);
    if (tokens < 0) return reject(exchange, 429);
    return chain.filter(exchange);
  }
}`;

export default function SystemThinking() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="systems" className="section" ref={ref} style={{ borderBottom: "1px solid var(--border)" }}>
      <div className="container">

        <motion.div custom={0} variants={fadeUp} initial="hidden" animate={inView ? "show" : "hidden"}>
          <span className="section-label">Engineering Depth</span>
        </motion.div>

        <motion.div
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          style={{ marginBottom: 40 }}
        >
          <h2 style={{
            fontSize: "clamp(24px, 4vw, 40px)",
            fontWeight: 800,
            letterSpacing: "-0.025em",
            lineHeight: 1.15,
            color: "var(--text-1)",
          }}>
            I think in systems.
          </h2>
          <p style={{ fontSize: 14, color: "var(--text-3)", marginTop: 10, maxWidth: 500 }}>
            Building CRUD apps is easy. Building systems that stay up, scale horizontally, and recover from failure — that takes depth.
          </p>
        </motion.div>

        {/* Code block */}
        <motion.div
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          style={{ marginBottom: 32 }}
        >
          <div className="code-block">
            {/* Window bar */}
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 14, paddingBottom: 12, borderBottom: "1px solid var(--border)" }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--border-2)" }} />
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--border-2)" }} />
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--border-2)" }} />
              <span style={{ marginLeft: 8, fontSize: 11, color: "var(--text-3)" }}>RateLimitFilter.java</span>
            </div>
            <pre style={{ margin: 0, whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
              <code style={{ fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.75 }}>{CODE}</code>
            </pre>
          </div>
        </motion.div>

        {/* Skills grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: 12,
        }}>
          {SYSTEM_DESIGN_SKILLS.map((skill, i) => (
            <motion.div
              key={skill.title}
              custom={i + 3}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
              className="card"
              style={{ padding: 20 }}
            >
              <h3 style={{ fontSize: 13, fontWeight: 600, color: "var(--text-1)", marginBottom: 8 }}>{skill.title}</h3>
              <p style={{ fontSize: 12, color: "var(--text-3)", lineHeight: 1.65 }}>{skill.description}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
