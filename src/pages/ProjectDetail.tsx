import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Github,
  Share2,
  Sparkles,
} from "lucide-react";
import { ProjectMediaSlide, SLIDE_LABELS } from "@/components/projects/ProjectMediaSlide";
import { PROJECTS, SKILLS } from "@/data/portfolio";

export function ProjectDetail() {
  const { projectId } = useParams<{ projectId: string }>();
  const project = PROJECTS.find((p) => p.id === projectId);
  const [slideIndex, setSlideIndex] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  // Reset carousel to first slide when navigating between related projects
  useEffect(() => {
    setSlideIndex(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [projectId]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setSlideIndex((prev) => (prev - 1 + SLIDE_LABELS.length) % SLIDE_LABELS.length);
      } else if (e.key === "ArrowRight") {
        setSlideIndex((prev) => (prev + 1) % SLIDE_LABELS.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const shortName = project.title.split(" — ")[0];
  const otherProjects = PROJECTS.filter((p) => p.id !== project.id);

  const copyPageLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Ignore clipboard errors in restricted environments
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb Strip */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4 text-xs text-[var(--text-muted)]"
      >
        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-primary)] transition hover:text-[var(--accent)]"
          >
            <ArrowLeft className="size-3.5" />
            <span>Back to Projects</span>
          </Link>
          <span>/</span>
          <span>{project.category}</span>
          <span>/</span>
          <span className="font-mono text-[var(--accent)]">{shortName}</span>
        </div>

        <button
          type="button"
          onClick={copyPageLink}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent)] cursor-pointer"
        >
          {copiedLink ? (
            <>
              <Check className="size-3.5 text-emerald-500" />
              <span>Link copied</span>
            </>
          ) : (
            <>
              <Share2 className="size-3.5" />
              <span>Share</span>
            </>
          )}
        </button>
      </nav>

      {/* Amazon-Style Product Detail Grid */}
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Gallery Column: Vertical Thumbnails + Main Carousel */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row lg:sticky lg:top-24 lg:col-span-6">
          {/* Thumbnail Strip */}
          <div className="flex gap-2 overflow-x-auto pb-1 sm:w-24 sm:flex-col sm:overflow-visible sm:pb-0">
            {SLIDE_LABELS.map((label, idx) => {
              const active = slideIndex === idx;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Show ${label}`}
                  className={`group flex shrink-0 flex-col overflow-hidden rounded-xl border text-left transition cursor-pointer sm:w-full ${
                    active
                      ? "border-[var(--accent)] ring-2 ring-[var(--accent)]/30"
                      : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] opacity-75 hover:opacity-100"
                  }`}
                >
                  <div className="h-14 w-20 overflow-hidden sm:h-16 sm:w-full">
                    <ProjectMediaSlide project={project} slideIndex={idx} compact />
                  </div>
                  <span className="truncate border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-1.5 py-1 font-mono text-[9px] font-medium text-[var(--text-secondary)]">
                    {label.split(" ")[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Main Carousel Frame */}
          <div className="relative flex-1 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-md">
            <div className="aspect-[16/11] w-full">
              <ProjectMediaSlide project={project} slideIndex={slideIndex} />
            </div>

            {/* Prev / Next Arrows */}
            <button
              type="button"
              onClick={() =>
                setSlideIndex((prev) => (prev - 1 + SLIDE_LABELS.length) % SLIDE_LABELS.length)
              }
              aria-label="Previous slide"
              className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/90 p-2 text-[var(--text-primary)] shadow-md backdrop-blur-sm transition hover:border-[var(--accent)] cursor-pointer"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setSlideIndex((prev) => (prev + 1) % SLIDE_LABELS.length)}
              aria-label="Next slide"
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/90 p-2 text-[var(--text-primary)] shadow-md backdrop-blur-sm transition hover:border-[var(--accent)] cursor-pointer"
            >
              <ChevronRight className="size-4" />
            </button>

            {/* Bottom Carousel Caption Bar */}
            <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs">
              <span className="font-mono font-medium text-[var(--text-primary)]">
                {SLIDE_LABELS[slideIndex]}
              </span>
              <span className="font-mono text-[var(--text-muted)]">
                {slideIndex + 1} / {SLIDE_LABELS.length}
              </span>
            </div>
          </div>
        </div>

        {/* Right Product Details, Specs & Action Box */}
        <div className="space-y-6 lg:col-span-6">
          {/* Title & Status */}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono rounded-md border border-[var(--border-subtle)] bg-[var(--bg-stage)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]">
                {project.category}
              </span>
              <span className="font-mono rounded-md bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent)]">
                {project.status}
              </span>
              <span className="font-mono text-xs text-[var(--text-muted)]">{project.period}</span>
            </div>

            <h1 className="mt-3 text-2xl font-bold leading-snug tracking-tight text-[var(--text-primary)] sm:text-3xl">
              {project.title}
            </h1>
            <p className="mt-2 text-base leading-relaxed text-[var(--text-secondary)]">
              {project.tagline}
            </p>
          </div>

          {/* Highlighted "What I could bring" Callout */}
          <div className="rounded-2xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
              <Sparkles className="size-4" />
              <span>What I could bring</span>
            </div>
            <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
              {project.whatIBring}
            </p>
          </div>

          {/* Primary Action Panel ("Buy Box") */}
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 shadow-xs">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)] shadow-xs transition hover:bg-[var(--accent-hover)]"
              >
                <span>Visit Project Website</span>
                <ArrowUpRight className="size-4" />
              </a>
            ) : (
              <span className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--accent)]/50 bg-[var(--accent-soft)] px-5 py-3 text-sm font-semibold text-[var(--accent)]">
                <Clock className="size-4" />
                <span>Live Website · Deploying soon!!</span>
              </span>
            )}

            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-stage)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent)]"
              >
                <Github className="size-4" />
                <span>Source Repo</span>
              </a>
            ) : (
              <span className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-stage)] px-5 py-3 text-sm font-semibold text-[var(--text-muted)]">
                <Github className="size-4" />
                <span>Git Repo · Deploying soon!!</span>
              </span>
            )}
          </div>

          {/* "About this build" Bullet Details */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">
              About this build
            </h2>
            <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              <p>
                <strong className="text-[var(--text-primary)]">Problem solved:</strong>{" "}
                {project.problem}
              </p>
              <p>
                <strong className="text-[var(--text-primary)]">Architecture:</strong>{" "}
                {project.solution}
              </p>
            </div>
            <ul className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4">
              {project.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--accent)]" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technical Spec Table */}
          <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
            <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-stage)]/60 px-5 py-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                Technical Specifications
              </h2>
            </div>
            <dl className="divide-y divide-[var(--border-subtle)] text-sm">
              <div className="grid grid-cols-3 gap-4 px-5 py-3">
                <dt className="font-mono text-xs text-[var(--text-muted)]">Category</dt>
                <dd className="col-span-2 font-medium text-[var(--text-primary)]">
                  {project.category}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-4 px-5 py-3">
                <dt className="font-mono text-xs text-[var(--text-muted)]">Timeline</dt>
                <dd className="col-span-2 font-medium text-[var(--text-primary)]">
                  {project.period}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-4 px-5 py-3">
                <dt className="font-mono text-xs text-[var(--text-muted)]">Key Outcome</dt>
                <dd className="col-span-2 font-medium text-[var(--accent)]">
                  {project.accentMetric}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-4 px-5 py-3">
                <dt className="font-mono text-xs text-[var(--text-muted)]">Tech Stack</dt>
                <dd className="col-span-2 flex flex-wrap gap-1.5">
                  {project.skillIds.map((skillId) => {
                    const skill = SKILLS.find((s) => s.id === skillId);
                    if (!skill) return null;
                    return (
                      <Link
                        key={skill.id}
                        to={`/projects?skill=${skill.id}`}
                        className="font-mono rounded-md border border-[var(--border-subtle)] bg-[var(--bg-stage)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        {skill.shortLabel ?? skill.label}
                      </Link>
                    );
                  })}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Related Builds Strip ("Explore more builds") */}
      <section className="mt-14 border-t border-[var(--border-subtle)] pt-8">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-display text-xl text-[var(--text-primary)]">Explore More Builds</h2>
          <Link to="/projects" className="text-xs font-semibold text-[var(--accent)] hover:underline">
            All projects →
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {otherProjects.map((item) => (
            <Link
              key={item.id}
              to={`/projects/${item.id}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] transition hover:border-[var(--accent)]"
            >
              <div className="aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-subtle)]">
                <ProjectMediaSlide project={item} slideIndex={0} compact />
              </div>
              <div className="p-4">
                <h3 className="text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                  {item.title.split(" — ")[0]}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-[var(--text-muted)]">
                  {item.tagline}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
