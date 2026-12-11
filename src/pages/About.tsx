import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import logoSvg from "@/assets/logo.svg";
import { PROFILE } from "@/data/portfolio";

// const PILLARS = [
//   {
//     icon: Cpu,
//     title: "Agentic AI Systems",
//     text: "Multi-step LangGraph workflows, chainful RAG, tool calling, and low-latency voice/text streaming.",
//   },
//   {
//     icon: Layers,
//     title: "Full-Stack Architecture",
//     text: "FastAPI, Django, and Node.js APIs paired with PostgreSQL, MongoDB, Redis, and clean TypeScript frontends.",
//   },
//   {
//     icon: Code2,
//     title: "Offline-First Mobile",
//     text: "Cross-platform Flutter apps engineered for fast local SQLite state and seamless cloud sync.",
//   },
// ];

export function About() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-[var(--border-subtle)] pb-8">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
          About Me
        </span>
        <h1 className="font-display mt-2 text-3xl text-[var(--text-primary)] sm:text-4xl">
          Building practical software that removes busywork.
        </h1>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-12">
        <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)] md:col-span-8">
          {PROFILE.aboutStory.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          <div className="pt-4 flex flex-wrap gap-3">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition hover:bg-[var(--accent-hover)]"
            >
              <span>Explore Projects</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent)]"
            >
              <span>Get in Touch</span>
            </Link>
          </div>
        </div>

        <aside className="flex flex-col items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-stage)] p-6 text-center md:col-span-4">
          <img src={logoSvg} alt="Hitarth Ganatra Emblem" className="size-24" />
          <h2 className="font-display mt-4 text-lg text-[var(--text-primary)]">
            {PROFILE.name}
          </h2>
          <p className="font-mono mt-1 text-xs text-[var(--text-muted)]">{PROFILE.location}</p>
          <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
            MCA @ Nirma University <br /> BCA Merit Scholar (9.54 CGPA)
          </p>
        </aside>
      </div>

      {/* <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5"
            >
              <div className="inline-flex size-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <Icon className="size-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-[var(--text-primary)]">
                {pillar.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                {pillar.text}
              </p>
            </div>
          );
        })}
      </div> */}
    </div>
  );
}
