"use client";

import { ExternalLink } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { PERSONAL } from "@/lib/data";

const NAV = ["About", "Stack", "Projects", "Experience", "Contact"];
const SOCIAL = [
  { Icon: GithubIcon,   href: PERSONAL.links.github,   label: "GitHub"   },
  { Icon: LinkedinIcon, href: PERSONAL.links.linkedin, label: "LinkedIn" },
  { Icon: ExternalLink, href: PERSONAL.links.leetcode, label: "LeetCode" },
];

export default function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid var(--border)",
      padding: "32px 0",
    }}>
      <div className="container" style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 20,
      }}>
        {/* Brand */}
        <a href="#" style={{ textDecoration: "none" }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text-3)" }}>
            prashant<span style={{ color: "var(--text-2)" }}>.dev</span>
          </span>
        </a>

        {/* Nav */}
        <nav style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          {NAV.map(n => (
            <a
              key={n}
              href={`#${n.toLowerCase()}`}
              style={{
                fontSize: 12,
                color: "var(--text-3)",
                textDecoration: "none",
                transition: "color 0.15s",
              }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--text-2)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--text-3)")}
            >
              {n}
            </a>
          ))}
        </nav>

        {/* Social + copyright */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {SOCIAL.map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              style={{
                width: 30, height: 30,
                borderRadius: 6,
                border: "1px solid var(--border)",
                background: "var(--surface)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--text-3)",
                transition: "border-color 0.15s, color 0.15s",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border-2)";
                (e.currentTarget as HTMLElement).style.color = "var(--text-2)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                (e.currentTarget as HTMLElement).style.color = "var(--text-3)";
              }}
            >
              <Icon size={13} />
            </a>
          ))}
          <span style={{ marginLeft: 8, fontSize: 11, color: "var(--text-3)" }}>
            © {new Date().getFullYear()} {PERSONAL.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
