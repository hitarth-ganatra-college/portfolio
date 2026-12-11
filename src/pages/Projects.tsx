import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight, Eye, Filter, Github, Sparkles, X } from "lucide-react";
import { ProjectMediaSlide } from "@/components/projects/ProjectMediaSlide";
import { PROJECTS, SKILLS, type ProjectItem } from "@/data/portfolio";

const CATEGORIES: Array<ProjectItem["category"] | "All"> = [
  "All",
  "Full-Stack",
  "ML & Data",
  "Mobile & AI",
  "Agentic AI",
];

export function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeSkillId = searchParams.get("skill");
  const [activeCategory, setActiveCategory] = useState<ProjectItem["category"] | "All">("All");

  const activeSkill = useMemo(
    () => SKILLS.find((s) => s.id === activeSkillId) ?? null,
    [activeSkillId]
  );

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((proj) => {
      const matchesCategory = activeCategory === "All" || proj.category === activeCategory;
      const matchesSkill = !activeSkillId || proj.skillIds.includes(activeSkillId);
      return matchesCategory && matchesSkill;
    });
  }, [activeCategory, activeSkillId]);

  const clearSkillFilter = () => {
    searchParams.delete("skill");
    setSearchParams(searchParams);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-8 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            Selected Engineering Work
          </span>
          <h1 className="font-display mt-2 text-3xl text-[var(--text-primary)] sm:text-4xl">
            Projects &amp; Case Studies
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            Explore builds at a glance—open any card for the full architecture, carousel, and specs.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                activeCategory === cat
                  ? "bg-[var(--accent)] text-[var(--accent-contrast)]"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Active Skill Banner (when arriving from the Brain Skill Graph) */}
      {activeSkill && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-[var(--text-primary)]">
            <Filter className="size-4 text-[var(--accent)]" />
            <span>
              Filtered by skill: <strong className="font-semibold">{activeSkill.label}</strong>
            </span>
          </div>
          <button
            type="button"
            onClick={clearSkillFilter}
            className="inline-flex items-center gap-1 rounded-lg bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] hover:opacity-90 cursor-pointer"
          >
            <X className="size-3.5" />
            Clear filter
          </button>
        </div>
      )}

      {/* Divided Cards Grid (Top = Image, Bottom = Clean Text + 3 Expandable Circle Buttons) */}
      <div className="mt-8 grid gap-7 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-xs transition hover:border-[var(--border-strong)] hover:shadow-md"
          >
            {/* Top Half: Visual Preview */}
            <Link
              to={`/projects/${project.id}`}
              aria-label={`Inspect ${project.title} details`}
              className="relative block aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-subtle)]"
            >
              <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.02]">
                <ProjectMediaSlide project={project} slideIndex={0} compact />
              </div>
            </Link>

            {/* Bottom Half: Essential Text Only + Bottom-Right Circle Actions */}
            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <Link
                  to={`/projects/${project.id}`}
                  className="block text-lg font-bold leading-snug tracking-tight text-[var(--text-primary)] transition hover:text-[var(--accent)] sm:text-xl"
                >
                  {project.title}
                </Link>

                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {project.tagline}
                </p>

                <div className="mt-4 inline-flex items-start gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-stage)] px-3 py-2 text-xs text-[var(--text-primary)]">
                  <Sparkles className="mt-0.5 size-3.5 shrink-0 text-[var(--accent)]" />
                  <span>
                    <strong className="font-semibold">What I could bring:</strong>{" "}
                    {project.whatIBring}
                  </span>
                </div>
              </div>

              {/* 3 Small Circle Buttons (Expand Text on Hover) */}
              <div className="mt-5 flex items-center justify-end gap-2 pt-2">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit Project Website"
                    className="group/btn inline-flex h-9 items-center overflow-hidden rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] shadow-xs transition-all duration-300 hover:bg-[var(--accent-hover)]"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center">
                      <ArrowUpRight className="size-4" />
                    </span>
                    <span className="max-w-0 overflow-hidden whitespace-nowrap pr-0 text-xs font-semibold opacity-0 transition-all duration-300 group-hover/btn:max-w-[9rem] group-hover/btn:pr-3.5 group-hover/btn:opacity-100 group-focus-visible/btn:max-w-[9rem] group-focus-visible/btn:pr-3.5 group-focus-visible/btn:opacity-100">
                      Visit Website
                    </span>
                  </a>
                ) : (
                  <button
                    type="button"
                    aria-label="Live site deploying soon"
                    className="group/btn inline-flex h-9 items-center overflow-hidden rounded-full border border-dashed border-[var(--accent)]/60 bg-[var(--accent-soft)] text-[var(--accent)] transition-all duration-300 cursor-default"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center">
                      <ArrowUpRight className="size-4" />
                    </span>
                    <span className="max-w-0 overflow-hidden whitespace-nowrap pr-0 text-xs font-semibold opacity-0 transition-all duration-300 group-hover/btn:max-w-[9.5rem] group-hover/btn:pr-3.5 group-hover/btn:opacity-100 group-focus-visible/btn:max-w-[9.5rem] group-focus-visible/btn:pr-3.5 group-focus-visible/btn:opacity-100">
                      Deploying soon!!
                    </span>
                  </button>
                )}

                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Source Repo"
                    className="group/btn inline-flex h-9 items-center overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--bg-stage)] text-[var(--text-primary)] transition-all duration-300 hover:border-[var(--accent)]"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center">
                      <Github className="size-4" />
                    </span>
                    <span className="max-w-0 overflow-hidden whitespace-nowrap pr-0 text-xs font-semibold opacity-0 transition-all duration-300 group-hover/btn:max-w-[7.5rem] group-hover/btn:pr-3.5 group-hover/btn:opacity-100 group-focus-visible/btn:max-w-[7.5rem] group-focus-visible/btn:pr-3.5 group-focus-visible/btn:opacity-100">
                      Source Repo
                    </span>
                  </a>
                ) : (
                  <button
                    type="button"
                    aria-label="Git repo deploying soon"
                    className="group/btn inline-flex h-9 items-center overflow-hidden rounded-full border border-dashed border-[var(--border-strong)] bg-[var(--bg-stage)] text-[var(--text-muted)] transition-all duration-300 cursor-default"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center">
                      <Github className="size-4" />
                    </span>
                    <span className="max-w-0 overflow-hidden whitespace-nowrap pr-0 text-xs font-semibold opacity-0 transition-all duration-300 group-hover/btn:max-w-[9.5rem] group-hover/btn:pr-3.5 group-hover/btn:opacity-100 group-focus-visible/btn:max-w-[9.5rem] group-focus-visible/btn:pr-3.5 group-focus-visible/btn:opacity-100">
                      Deploying soon!!
                    </span>
                  </button>
                )}

                <Link
                  to={`/projects/${project.id}`}
                  aria-label="View Project Details"
                  className="group/btn inline-flex h-9 items-center overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--bg-primary)] text-[var(--text-primary)] transition-all duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center">
                    <Eye className="size-4" />
                  </span>
                  <span className="max-w-0 overflow-hidden whitespace-nowrap pr-0 text-xs font-semibold opacity-0 transition-all duration-300 group-hover/btn:max-w-[7.5rem] group-hover/btn:pr-3.5 group-hover/btn:opacity-100 group-focus-visible/btn:max-w-[7.5rem] group-focus-visible/btn:pr-3.5 group-focus-visible/btn:opacity-100">
                    View Details
                  </span>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="mt-10 rounded-2xl border border-dashed border-[var(--border-strong)] p-10 text-center">
          <p className="text-sm text-[var(--text-muted)]">
            No projects matched this filter combination yet.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("All");
              clearSkillFilter();
            }}
            className="mt-3 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-contrast)] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
