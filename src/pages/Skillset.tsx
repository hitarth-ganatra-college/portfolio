import { useState } from "react";
import { Brain3DCanvas } from "@/components/brain/Brain3DCanvas";
import { NeuralSkillGraph } from "@/components/brain/NeuralSkillGraph";
import { CATEGORY_META, SKILLS, type SkillCategory } from "@/data/portfolio";

export function Skillset() {
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>("langgraph");

  const categories = Object.keys(CATEGORY_META) as SkillCategory[];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-[var(--border-subtle)] pb-8">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
          Interactive Capabilities Map
        </span>
        <h1 className="font-display mt-2 text-3xl text-[var(--text-primary)] sm:text-4xl">
          Skillset & Neural Architecture
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          Click any skill node in the brain graph or matrix below to trace how languages, frameworks,
          and AI pipelines connect across my real projects and internships.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Interactive Neural Graph */}
        <div className="stage-grid-bg relative flex min-h-[560px] flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-stage)] lg:col-span-7">
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center pt-12 pb-32">
            <div className="h-full w-full">
              <Brain3DCanvas onActivate={() => {}} ghostMode />
            </div>
          </div>
          <NeuralSkillGraph
            selectedSkillId={selectedSkillId}
            onSelectSkill={setSelectedSkillId}
          />
        </div>

        {/* Categorized Matrix */}
        <div className="space-y-4 lg:col-span-5">
          {categories.map((cat) => {
            const items = SKILLS.filter((s) => s.category === cat);
            return (
              <div
                key={cat}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5"
              >
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-sm font-bold text-[var(--text-primary)]">
                    {CATEGORY_META[cat].label}
                  </h2>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {items.length} {items.length === 1 ? "skill" : "skills"}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => {
                    const active = selectedSkillId === skill.id;
                    return (
                      <button
                        key={skill.id}
                        type="button"
                        onClick={() => setSelectedSkillId(skill.id)}
                        className={`font-mono rounded-lg border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                          active
                            ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)]"
                            : "border-[var(--border-subtle)] bg-[var(--bg-stage)] text-[var(--text-secondary)] hover:border-[var(--accent)]"
                        }`}
                      >
                        {skill.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
