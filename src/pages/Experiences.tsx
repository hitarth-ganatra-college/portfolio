import { ArrowRight, Briefcase, GraduationCap, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { SKILLS } from "@/data/portfolio";

interface TimelineMilestone {
  step: number;
  tag: string;
  kind: "education" | "internship";
  period: string;
  title: string;
  organization: string;
  location: string;
  description: string;
  highlight?: string;
  skillIds?: string[];
}

const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    step: 1,
    tag: "BCA · Degree",
    kind: "education",
    period: "2022 – 2025",
    title: "Bachelor of Computer Applications (BCA)",
    organization: "CHARUSAT University",
    location: "Gujarat, India",
    description:
      "Built core CS fundamentals across data structures, OOP, databases, and full-stack software engineering.",
    highlight: "CGPA: 9.54 · Full Merit Scholarship",
  },
  {
    step: 2,
    tag: "BCA Internship",
    kind: "internship",
    period: "May 2024 – June 2024",
    title: "Python Django Intern",
    organization: "Brainybeam Info-Tech Pvt. Ltd.",
    location: "Ahmedabad",
    description:
      "Developed and deployed server-side web applications with Python and Django, building database models and REST APIs inside an agile team.",
    skillIds: ["python", "postgresql", "fastapi", "docker"],
  },
  {
    step: 3,
    tag: "MCA · Ongoing",
    kind: "education",
    period: "2025 – 2027",
    title: "Master of Computer Applications (MCA)",
    organization: "Nirma University",
    location: "Ahmedabad, India",
    description:
      "Deepening distributed systems architecture, AI orchestration, and scalable backend engineering.",
    highlight: "CGPA: 8.48 · Ongoing",
  },
  {
    step: 4,
    tag: "MCA Internship",
    kind: "internship",
    period: "May 2026 – June 2026",
    title: "Agentic AI Project Intern",
    organization: "Wexai Multiwebx AI Innovations",
    location: "Ahmedabad",
    description:
      "Engineering multi-step LangGraph workflows with conditional routing, chainful RAG, reflection loops, and low-latency WebSockets + WebRTC streaming.",
    skillIds: ["langgraph", "langchain", "rag", "python", "fastapi", "websockets"],
  },
];

function MilestoneCard({
  item,
  align,
}: {
  item: TimelineMilestone;
  align: "left" | "right";
}) {
  const isEducation = item.kind === "education";
  const isRightAlignedText = align === "left";

  return (
    <div
      className={`rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 shadow-xs transition hover:border-[var(--border-strong)] ${
        isRightAlignedText ? "md:text-right" : "text-left"
      }`}
    >
      {/* Pill Tag & Period */}
      <div
        className={`flex flex-wrap items-center gap-2 ${
          isRightAlignedText ? "md:justify-end" : "justify-start"
        }`}
      >
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
            isEducation
              ? "border border-[var(--border-strong)] bg-[var(--bg-stage)] text-[var(--text-primary)]"
              : "bg-[var(--accent)] text-[var(--accent-contrast)]"
          }`}
        >
          {isEducation ? (
            <GraduationCap className="size-3.5" />
          ) : (
            <Briefcase className="size-3.5" />
          )}
          <span>{item.tag}</span>
        </span>
      </div>

      <p className="font-display mt-3 text-lg text-[var(--accent)] sm:text-xl">
        {item.period}
      </p>

      <h2 className="mt-1 text-base font-bold text-[var(--text-primary)] sm:text-lg">
        {item.title}
      </h2>
      <p className="font-mono text-xs text-[var(--text-muted)]">
        {item.organization} · {item.location}
      </p>

      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
        {item.description}
      </p>

      {item.highlight && (
        <p className="font-mono mt-3 inline-block rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-stage)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)]">
          {item.highlight}
        </p>
      )}

      {item.skillIds && item.skillIds.length > 0 && (
        <div
          className={`mt-3 flex flex-wrap gap-1.5 ${
            isRightAlignedText ? "md:justify-end" : "justify-start"
          }`}
        >
          {item.skillIds.map((id) => {
            const skill = SKILLS.find((s) => s.id === id);
            if (!skill) return null;
            return (
              <span
                key={id}
                className="font-mono rounded-md border border-[var(--border-subtle)] bg-[var(--bg-stage)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]"
              >
                {skill.shortLabel ?? skill.label}
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function Experiences() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Centered Timeline Card Shell */}
      <section className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-stage)]/70 px-4 py-10 sm:px-8 md:px-12">
        <div className="text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            Education & Internships
          </span>
          <h1 className="font-display mt-2 text-3xl text-[var(--text-primary)] sm:text-4xl">
            TIMELINE
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[var(--text-muted)]">
            From BCA &amp; MCA foundations to hands-on internships—and the next chapter ahead.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative mt-12">
          {/* Continuous Vertical Dashed Spine (Left on mobile, Center on md+) */}
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-6 border-l-2 border-dashed border-[var(--border-strong)] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-8 md:space-y-10">
            {TIMELINE_MILESTONES.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              const isEducation = item.kind === "education";

              return (
                <div
                  key={item.step}
                  className="relative grid grid-cols-[3rem_1fr] items-center gap-4 md:grid-cols-[1fr_auto_1fr] md:gap-0"
                >
                  {/* Desktop Left Slot */}
                  <div className="hidden md:flex md:items-center md:justify-end">
                    {isLeft && (
                      <div className="flex w-full items-center justify-end">
                        <div className="w-full max-w-md">
                          <MilestoneCard item={item} align="left" />
                        </div>
                        <span
                          aria-hidden="true"
                          className="w-8 shrink-0 border-t-2 border-dashed border-[var(--border-strong)]"
                        />
                      </div>
                    )}
                  </div>

                  {/* Center Numbered Circle Node */}
                  <div className="relative z-10 flex items-center justify-center">
                    <div
                      className={`font-display flex size-12 items-center justify-center rounded-full border-[3px] bg-[var(--bg-elevated)] text-base shadow-sm ${
                        isEducation
                          ? "border-[var(--text-primary)] text-[var(--text-primary)]"
                          : "border-[var(--accent)] text-[var(--accent)]"
                      }`}
                    >
                      {item.step}
                    </div>
                  </div>

                  {/* Desktop Right Slot + Mobile Single-Column Content */}
                  <div className="flex items-center">
                    {/* Mobile Card (always right of the left spine) */}
                    <div className="flex w-full items-center md:hidden">
                      <span
                        aria-hidden="true"
                        className="w-4 shrink-0 border-t-2 border-dashed border-[var(--border-strong)]"
                      />
                      <div className="w-full">
                        <MilestoneCard item={item} align="right" />
                      </div>
                    </div>

                    {/* Desktop Even Step Card */}
                    <div className="hidden md:flex md:w-full md:items-center">
                      {!isLeft && (
                        <>
                          <span
                            aria-hidden="true"
                            className="w-8 shrink-0 border-t-2 border-dashed border-[var(--border-strong)]"
                          />
                          <div className="w-full max-w-md">
                            <MilestoneCard item={item} align="right" />
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Final Blank Hollow Dot Terminating the Vertical Spine */}
            <div className="relative grid grid-cols-[3rem_1fr] items-center md:grid-cols-[1fr_auto_1fr]">
              <div className="hidden md:block" />
              <div className="relative z-10 flex items-center justify-center">
                <div
                  aria-label="Upcoming milestone: Soon"
                  className="flex size-12 items-center justify-center rounded-full border-[3px] border-dashed border-[var(--accent)] bg-[var(--bg-primary)] shadow-sm"
                >
                  <span className="size-2.5 animate-pulse rounded-full bg-[var(--accent)]" />
                </div>
              </div>
              <div className="hidden md:block" />
            </div>
          </div>
        </div>

        {/* Centered Final Chapter Card Below the End Node */}
        <div className="mt-5 flex justify-center">
          <div className="w-full max-w-md rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-elevated)]/80 p-6 text-center shadow-xs">
            <span className="font-mono inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
              <Sparkles className="size-3.5" />
              Soon…
            </span>
            <h2 className="font-display mt-3 text-lg text-[var(--text-primary)]">
              Next Role Loading
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
              Currently looking for full-time or high-impact AI &amp; Full-Stack engineering
              opportunities.
            </p>
            <Link
              to="/contact"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline"
            >
              <span>Let&apos;s connect</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
