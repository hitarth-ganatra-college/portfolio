import { useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Briefcase, ExternalLink, FolderGit2, X } from "lucide-react";
import { Link } from "react-router-dom";
import {
  CATEGORY_META,
  EXPERIENCES,
  PROJECTS,
  SKILLS,
  type SkillCategory,
  type SkillNode,
} from "@/data/portfolio";

interface NeuralSkillGraphProps {
  selectedSkillId: string | null;
  onSelectSkill: (id: string | null) => void;
  onHoverSkill?: (label: string | null) => void;
  onBackToBrain?: () => void;
  companionSlot?: ReactNode;
  compact?: boolean;
}

const SHORT_CATEGORY_LABELS: Record<SkillCategory, string> = {
  ai: "AI",
  frontend: "Frontend",
  backend: "Backend",
  data: "Data",
  infra: "Infra",
};

/**
 * Computes a gentle organic quadratic Bezier path between two normalized (0-100) nodes
 * so overlapping synaptic fibers curve cleanly like an Obsidian neural constellation.
 */
function buildCurvedEdgePath(from: SkillNode, to: SkillNode, index: number): string {
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const dir = index % 2 === 0 ? 1 : -1;
  const offset = Math.min(8, len * 0.18) * dir;
  const cx = mx + (-dy / len) * offset;
  const cy = my + (dx / len) * offset;
  return `M ${from.x} ${from.y} Q ${cx.toFixed(2)} ${cy.toFixed(2)} ${to.x} ${to.y}`;
}

export function NeuralSkillGraph({
  selectedSkillId,
  onSelectSkill,
  onHoverSkill,
  onBackToBrain,
  companionSlot,
  compact = false,
}: NeuralSkillGraphProps) {
  const [activeCategory, setActiveCategory] = useState<SkillCategory | "all">("all");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const focusedId = hoveredId ?? selectedSkillId;

  const filteredSkills = useMemo(() => {
    if (activeCategory === "all") return SKILLS;
    return SKILLS.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const focusedConnections = useMemo(() => {
    if (!focusedId) return new Set<string>();
    const node = SKILLS.find((s) => s.id === focusedId);
    return new Set([focusedId, ...(node?.connections ?? [])]);
  }, [focusedId]);

  const edges = useMemo(() => {
    const visibleSet = new Set(filteredSkills.map((s) => s.id));
    const list: Array<{ from: SkillNode; to: SkillNode; key: string; d: string }> = [];
    const seen = new Set<string>();

    let idx = 0;
    for (const skill of filteredSkills) {
      for (const targetId of skill.connections) {
        if (!visibleSet.has(targetId)) continue;
        const pairKey = [skill.id, targetId].sort().join("--");
        if (seen.has(pairKey)) continue;
        const target = SKILLS.find((s) => s.id === targetId);
        if (!target) continue;
        seen.add(pairKey);
        list.push({
          from: skill,
          to: target,
          key: pairKey,
          d: buildCurvedEdgePath(skill, target, idx++),
        });
      }
    }
    return list;
  }, [filteredSkills]);

  const selectedSkill = useMemo(
    () => SKILLS.find((s) => s.id === selectedSkillId) ?? null,
    [selectedSkillId]
  );

  const connectedProjects = useMemo(() => {
    if (!selectedSkill) return [];
    return PROJECTS.filter((p) => p.skillIds.includes(selectedSkill.id));
  }, [selectedSkill]);

  const connectedExperiences = useMemo(() => {
    if (!selectedSkill) return [];
    return EXPERIENCES.filter((e) => e.skillIds.includes(selectedSkill.id));
  }, [selectedSkill]);

  return (
    <div className="relative z-10 flex h-full w-full flex-col justify-between p-3.5 sm:p-5">
      {/* Single Unified Floating Glass HUD Bar */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/75 px-2.5 py-2 shadow-xs backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-1">
          {onBackToBrain && (
            <button
              type="button"
              onClick={onBackToBrain}
              className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)]/80 px-2 py-1 text-[11px] font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent)] cursor-pointer"
            >
              <ArrowLeft className="size-3" />
              <span>3D Brain</span>
            </button>
          )}

          <div className="flex flex-wrap items-center gap-0.5">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`rounded-lg px-2 py-1 text-[11px] font-medium transition cursor-pointer ${
                activeCategory === "all"
                  ? "bg-[var(--text-primary)] text-[var(--bg-primary)]"
                  : "text-[var(--text-muted)] hover:bg-[var(--bg-stage)] hover:text-[var(--text-primary)]"
              }`}
            >
              All
            </button>
            {(Object.keys(CATEGORY_META) as SkillCategory[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`inline-flex items-center gap-1 rounded-lg px-1.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                  activeCategory === cat
                    ? "bg-[var(--accent)] text-[var(--accent-contrast)]"
                    : "text-[var(--text-muted)] hover:bg-[var(--bg-stage)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span
                  className="size-1.5 rounded-full"
                  style={{
                    backgroundColor:
                      activeCategory === cat ? "currentColor" : CATEGORY_META[cat].dotColor,
                  }}
                />
                {SHORT_CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>
        </div>

        {companionSlot && <div className="hidden shrink-0 sm:block">{companionSlot}</div>}
      </div>

      {/* Obsidian Constellation Node Canvas */}
      <div className="relative my-2 flex-1 min-h-[280px] w-full">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          {/* Curved Synaptic Threads */}
          {edges.map(({ from, to, key, d }) => {
            const isHighlighted =
              focusedId != null && (from.id === focusedId || to.id === focusedId);
            return (
              <g key={key}>
                <path
                  d={d}
                  fill="none"
                  stroke={isHighlighted ? "var(--accent)" : "var(--border-strong)"}
                  strokeWidth={isHighlighted ? 0.55 : 0.28}
                  strokeOpacity={focusedId ? (isHighlighted ? 0.9 : 0.14) : 0.5}
                  strokeLinecap="round"
                  className="transition-opacity duration-300"
                />
                {isHighlighted && (
                  <circle r="0.7" fill="var(--accent)" opacity="0.9">
                    <animateMotion dur="2.2s" repeatCount="indefinite" path={d} />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>

        {/* Constellation Star Nodes */}
        {filteredSkills.map((skill) => {
          const isSelected = selectedSkillId === skill.id;
          const isConnected = focusedConnections.has(skill.id);
          const isDimmed = focusedId != null && !isConnected;
          const dotColor = CATEGORY_META[skill.category].dotColor;

          return (
            <motion.button
              key={skill.id}
              type="button"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: isSelected ? 1.08 : 1, opacity: isDimmed ? 0.32 : 1 }}
              transition={{ duration: 0.22 }}
              onClick={() => onSelectSkill(isSelected ? null : skill.id)}
              onMouseEnter={() => {
                setHoveredId(skill.id);
                onHoverSkill?.(skill.shortLabel ?? skill.label);
              }}
              onMouseLeave={() => {
                setHoveredId(null);
                onHoverSkill?.(null);
              }}
              style={{ left: `${skill.x}%`, top: `${skill.y}%` }}
              className={`group absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium whitespace-nowrap backdrop-blur-md transition-all cursor-pointer ${
                isSelected
                  ? "z-20 border-[var(--accent)] bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-[0_0_20px_-4px_var(--accent)]"
                  : isConnected
                    ? "z-15 border-[var(--accent)]/60 bg-[var(--bg-elevated)]/90 text-[var(--text-primary)] shadow-sm"
                    : "z-10 border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 text-[var(--text-secondary)] hover:border-[var(--accent)]/70 hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              }`}
            >
              <span
                className={`size-2 shrink-0 rounded-full transition-transform ${
                  isSelected ? "scale-125" : "group-hover:scale-110"
                }`}
                style={{
                  backgroundColor: isSelected ? "var(--accent)" : dotColor,
                  boxShadow: isSelected ? "0 0 8px var(--accent)" : undefined,
                }}
              />
              <span>{skill.shortLabel ?? skill.label}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Floating Frosted Glass Inspector */}
      <AnimatePresence mode="wait">
        {selectedSkill ? (
          <motion.div
            key={selectedSkill.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className={`relative z-30 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/85 p-3.5 shadow-lg backdrop-blur-md ${
              compact ? "max-h-52 overflow-y-auto" : ""
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  {selectedSkill.label}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                  {selectedSkill.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectSkill(null)}
                aria-label="Close skill details"
                className="rounded-lg p-1 text-[var(--text-muted)] transition hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="size-3.5" />
              </button>
            </div>

            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {/* Connected Projects */}
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-2.5">
                <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-[var(--text-primary)]">
                  <span className="inline-flex items-center gap-1">
                    <FolderGit2 className="size-3.5 text-[var(--accent)]" />
                    Projects ({connectedProjects.length})
                  </span>
                  <Link
                    to={`/projects?skill=${selectedSkill.id}`}
                    className="font-mono text-[10px] text-[var(--accent)] hover:underline"
                  >
                    View all →
                  </Link>
                </div>
                {connectedProjects.length > 0 ? (
                  <ul className="space-y-1">
                    {connectedProjects.slice(0, 2).map((proj) => (
                      <li key={proj.id} className="flex items-center justify-between gap-2 text-xs">
                        <span className="truncate font-medium text-[var(--text-secondary)]">
                          {proj.title.split(" — ")[0]}
                        </span>
                        {proj.liveUrl ? (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex shrink-0 items-center gap-0.5 font-mono text-[10px] text-[var(--accent)] hover:underline"
                          >
                            Site
                            <ExternalLink className="size-2.5" />
                          </a>
                        ) : (
                          <Link
                            to={`/projects/${proj.id}`}
                            className="inline-flex shrink-0 items-center gap-0.5 font-mono text-[10px] text-[var(--accent)] hover:underline"
                          >
                            Details →
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[11px] text-[var(--text-muted)]">
                    Applied across internal tools &amp; coursework.
                  </p>
                )}
              </div>

              {/* Connected Experience */}
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-2.5">
                <div className="mb-1.5 flex items-center gap-1 text-[11px] font-semibold text-[var(--text-primary)]">
                  <Briefcase className="size-3.5 text-[var(--accent)]" />
                  Experience ({connectedExperiences.length})
                </div>
                {connectedExperiences.length > 0 ? (
                  <ul className="space-y-1">
                    {connectedExperiences.map((exp) => (
                      <li key={exp.id} className="text-xs">
                        <span className="font-medium text-[var(--text-secondary)]">{exp.role}</span>
                        <span className="block font-mono text-[10px] text-[var(--text-muted)]">
                          {exp.company} · {exp.period}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[11px] text-[var(--text-muted)]">
                    Used in independent builds &amp; personal toolkit.
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="empty-hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative z-20 rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-elevated)]/60 px-3.5 py-2 text-center font-mono text-[11px] text-[var(--text-muted)] backdrop-blur-xs"
          >
            Select any star node to trace connected projects &amp; experience
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
