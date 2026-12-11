import { SKILLS, type ProjectItem } from "@/data/portfolio";

interface ProjectMediaSlideProps {
  project: ProjectItem;
  slideIndex: number;
  compact?: boolean;
}

export const SLIDE_LABELS = [
  "Product Preview",
  "System Architecture",
  "Tech & Data Stack",
  "Impact & Outcomes",
];

function getVisualAccent(id: string): { primary: string; secondary: string; badge: string } {
  switch (id) {
    case "multi-tts-studio":
      return { primary: "#D9531E", secondary: "#E16B8C", badge: "Kokoro · Chatterbox · ElevenLabs" };
    case "wind-turbine-ml":
      return { primary: "#D97706", secondary: "#0F766E", badge: "SCADA Sensors · Health & Cost ML" };
    case "personal-os":
      return { primary: "#EA580C", secondary: "#475569", badge: "Flutter · RAG · Sync" };
    case "lazy-query":
      return { primary: "#B45309", secondary: "#E16B8C", badge: "NL-to-SQL · Analytics" };
    default:
      return { primary: "#D9531E", secondary: "#475569", badge: "Full-Stack · AI" };
  }
}

export function ProjectMediaSlide({
  project,
  slideIndex,
  compact = false,
}: ProjectMediaSlideProps) {
  const customImg = project.galleryImages?.[slideIndex];
  if (customImg) {
    return (
      <img
        src={customImg}
        alt={`${project.title} — ${SLIDE_LABELS[slideIndex] ?? "Preview"}`}
        className="h-full w-full object-cover"
      />
    );
  }

  const palette = getVisualAccent(project.id);
  const shortTitle = project.title.split(" — ")[0];
  const stackLabels = project.skillIds
    .slice(0, 6)
    .map((id) => SKILLS.find((s) => s.id === id)?.shortLabel ?? id);

  // Slide 0: Product UI Preview
  if (slideIndex === 0) {
    return (
      <div className="stage-grid-bg relative flex h-full w-full items-center justify-center overflow-hidden bg-[var(--bg-stage)] p-4 sm:p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 size-44 rounded-full opacity-20 blur-2xl"
          style={{ backgroundColor: palette.primary }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-12 -left-12 size-44 rounded-full opacity-15 blur-2xl"
          style={{ backgroundColor: palette.secondary }}
        />

        {/* Mock Browser / App Window */}
        <div className="relative w-full max-w-[92%] overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-lg">
          {/* Window Bar */}
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2">
            <div className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-rose-400/80" />
              <span className="size-2 rounded-full bg-amber-400/80" />
              <span className="size-2 rounded-full bg-emerald-400/80" />
            </div>
            <span className="font-mono text-[10px] text-[var(--text-muted)]">
              {shortTitle.toLowerCase().replace(/\s+/g, "-")}.app
            </span>
            <span
              className="rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold text-white"
              style={{ backgroundColor: palette.primary }}
            >
              {project.category}
            </span>
          </div>

          {/* Mock App Content tailored to project */}
          <div className={`grid grid-cols-12 gap-2.5 p-3 ${compact ? "h-[132px]" : "h-[195px] sm:h-[225px]"}`}>
            {/* Sidebar / Modules */}
            <div className="col-span-4 flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-stage)]/70 p-2.5">
              <div>
                <div className="font-display text-xs text-[var(--text-primary)]">{shortTitle}</div>
                <div className="mt-1 font-mono text-[9px] text-[var(--text-muted)]">
                  {palette.badge}
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="h-2 w-4/5 rounded-full bg-[var(--border-strong)]/60" />
                <div
                  className="h-2 w-3/5 rounded-full opacity-80"
                  style={{ backgroundColor: palette.primary }}
                />
                <div className="h-2 w-3/4 rounded-full bg-[var(--border-strong)]/50" />
              </div>
            </div>

            {/* Main Panel */}
            <div className="col-span-8 flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 p-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-semibold text-[var(--text-primary)]">
                  {project.accentMetric}
                </span>
                <span className="size-2 rounded-full bg-emerald-500" />
              </div>

              {/* Visual Bar / Workflow Preview */}
              <div className="flex items-end gap-2 py-1">
                {[42, 68, 55, 88, 74, 95].map((pct, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-sm opacity-85"
                    style={{
                      height: `${Math.round((pct / 100) * (compact ? 42 : 76))}px`,
                      backgroundColor: i % 2 === 0 ? palette.primary : palette.secondary,
                    }}
                  />
                ))}
              </div>

              <div className="flex flex-wrap gap-1">
                {stackLabels.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-[var(--bg-stage)] px-1.5 py-0.5 font-mono text-[9px] text-[var(--text-muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Slide 1: System Architecture Flow
  if (slideIndex === 1) {
    return (
      <div className="stage-grid-bg flex h-full w-full flex-col justify-between bg-[var(--bg-stage)] p-6">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            System Architecture
          </span>
          <span className="font-mono text-[11px] text-[var(--text-muted)]">{shortTitle}</span>
        </div>

        <div className="my-auto grid grid-cols-3 items-center gap-3">
          {["Client / UI", "Agent & API Core", "Storage & Sync"].map((stage, idx) => (
            <div
              key={stage}
              className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3 text-center shadow-xs"
            >
              <span
                className="mx-auto mb-2 block size-2.5 rounded-full"
                style={{ backgroundColor: idx === 1 ? palette.primary : palette.secondary }}
              />
              <p className="font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                {stage}
              </p>
              <p className="mt-1 font-mono text-[10px] text-[var(--text-muted)]">
                {stackLabels[idx * 2] ?? "Service"}
              </p>
            </div>
          ))}
        </div>

        <p className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/90 px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
          {project.solution}
        </p>
      </div>
    );
  }

  // Slide 2: Tech & Data Stack
  if (slideIndex === 2) {
    return (
      <div className="stage-grid-bg flex h-full w-full flex-col justify-between bg-[var(--bg-stage)] p-6">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            Core Technologies
          </span>
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            {project.skillIds.length} modules
          </span>
        </div>

        <div className="my-auto flex flex-wrap justify-center gap-2.5">
          {project.skillIds.map((id) => {
            const label = SKILLS.find((s) => s.id === id)?.label ?? id;
            return (
              <span
                key={id}
                className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 font-mono text-xs font-semibold text-[var(--text-primary)] shadow-xs"
              >
                {label}
              </span>
            );
          })}
        </div>

        <div className="text-center font-mono text-[11px] text-[var(--text-muted)]">
          {project.period} · {project.status}
        </div>
      </div>
    );
  }

  // Slide 3: Impact & Outcomes
  return (
    <div className="stage-grid-bg flex h-full w-full flex-col justify-between bg-[var(--bg-stage)] p-6">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
          Impact &amp; Results
        </span>
        <span className="font-mono text-[11px] font-semibold text-[var(--text-primary)]">
          {project.accentMetric}
        </span>
      </div>

      <ul className="my-auto space-y-2.5">
        {project.outcomes.map((item, idx) => (
          <li
            key={item}
            className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)]"
          >
            <span
              className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold text-white"
              style={{ backgroundColor: palette.primary }}
            >
              {idx + 1}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="font-mono text-[11px] text-[var(--text-muted)]">
        What I could bring: {project.whatIBring}
      </div>
    </div>
  );
}
