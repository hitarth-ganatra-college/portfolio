import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { BrainStage } from "@/components/brain/BrainStage";
import { PROFILE } from "@/data/portfolio";

const HERO_STACK_PILLS = [
  {
    label: "LangChain Ecosystems",
    to: "/projects?skill=langchain",
    tone: "border-[var(--accent)]/35 bg-[var(--accent-soft)] text-[var(--accent)]",
  },
  {
    label: "Multi-Agent Workflows",
    to: "/projects?skill=langgraph",
    tone: "border-rose-500/30 bg-rose-500/12 text-rose-700 dark:text-rose-300",
  },
  {
    label: "Realtime Voice Systems",
    to: "/projects?skill=websockets",
    tone: "border-[var(--border-strong)] bg-[var(--bg-stage)] text-[var(--text-primary)]",
  },
  {
    label: "2 Internships",
    to: "/experiences",
    tone: "border-amber-600/30 bg-amber-500/12 text-amber-800 dark:text-amber-300",
  },
  {
    label: "Local → Production",
    to: "/projects",
    tone: "border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]",
  },
  {
    label: "Automated CI/CD",
    to: "/projects?skill=docker",
    tone: "border-[var(--accent)]/30 bg-[var(--bg-stage)] text-[var(--text-primary)]",
  },
];

export function Home() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [brainExpanded, setBrainExpanded] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3600);
    return () => clearInterval(timer);
  }, []);

  const currentRole = PROFILE.roles[roleIndex];
  const roleArticle = /^[aeiou]/i.test(currentRole) ? "an" : "a";

  return (
    <div
      className={`mx-auto px-4 py-6 transition-[max-width] duration-500 ease-out sm:px-6 lg:px-8 lg:py-8 ${
        brainExpanded ? "max-w-[1400px]" : "max-w-7xl"
      }`}
    >
      {/* Responsive Split Hero (expands brain stage & shrinks right column smoothly when open) */}
      <section className="flex flex-col gap-6 lg:min-h-[calc(100vh-11rem)] lg:flex-row lg:items-stretch lg:gap-6">
        {/* Left Interactive Mind Stage */}
        <div
          className={`w-full transition-[width] duration-500 ease-out ${
            brainExpanded ? "lg:w-[65%]" : "lg:w-[50%]"
          }`}
        >
          <BrainStage onExpandedChange={setBrainExpanded} />
        </div>

        {/* Right Positioning & CTAs (free-standing without card border) */}
        <div
          className={`flex w-full flex-col justify-center py-4 transition-[width] duration-500 ease-out sm:px-4 ${
            brainExpanded ? "lg:w-[35%] lg:pl-4 lg:pr-1" : "lg:w-[50%] lg:px-8"
          }`}
        >
          <div className="mt-6 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <span className="text-lg font-medium text-[var(--text-secondary)] sm:text-xl">
              Hello there, I&apos;m
            </span>
            <span className="font-display relative inline-block text-2xl text-[var(--accent)] sm:text-3xl">
              {PROFILE.shortName}
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.55, delay: 0.15 }}
                className="absolute right-0 -bottom-1 left-0 h-[3px] origin-left rounded-full bg-[var(--accent)]"
              />
            </span>
          </div>

          <div className="mt-3">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
              I work as {roleArticle}
            </span>
            <div className="relative mt-1 h-[4.75rem] sm:h-[6.5rem]">
              <AnimatePresence mode="wait">
                <motion.h1
                  key={currentRole}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                  className={`font-display absolute inset-0 flex items-center leading-[1.15] text-[var(--text-primary)] transition-all duration-300 ${
                    brainExpanded
                      ? "text-[clamp(1.45rem,2.35vw,2.2rem)]"
                      : "text-[clamp(1.55rem,2.8vw,2.55rem)]"
                  }`}
                >
                  {currentRole}
                </motion.h1>
              </AnimatePresence>
            </div>
          </div>

          <p className="mt-3 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
            {PROFILE.valueStatement}
          </p>

          <div className="mt-4 flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <MapPin className="size-3.5 text-[var(--accent)]" />
            <span>Based in {PROFILE.location}</span>
          </div>

          {/* Harmonized Interactive Stack Pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {HERO_STACK_PILLS.map((pill) => (
              <Link
                key={pill.label}
                to={pill.to}
                className={`inline-flex items-center rounded-full border px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[var(--accent)] ${pill.tone}`}
              >
                {pill.label}
              </Link>
            ))}
          </div>

          {/* Primary / Secondary CTA Hierarchy */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)] shadow-sm transition hover:bg-[var(--accent-hover)]"
            >
              <span>See my work</span>
              <ArrowRight className="size-4" />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-transparent px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent)] hover:bg-[var(--bg-stage)]"
            >
              <span>Contact me</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
