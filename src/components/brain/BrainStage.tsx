import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Brain3DCanvas } from "./Brain3DCanvas";
import { NeuralSkillGraph } from "./NeuralSkillGraph";
import { MobilePatrolBuddy, PixelSprite } from "./PixelAvatar";

interface BrainStageProps {
  onExpandedChange?: (expanded: boolean) => void;
}

export function BrainStage({ onExpandedChange }: BrainStageProps) {
  const [expanded, setExpanded] = useState(false);
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const [hoveredSkillLabel, setHoveredSkillLabel] = useState<string | null>(null);

  const setExpandedState = (next: boolean) => {
    setExpanded(next);
    onExpandedChange?.(next);
  };

  const openGraph = () => {
    setExpandedState(true);
    if (!selectedSkillId) {
      setSelectedSkillId("langgraph");
    }
  };

  return (
    <div
      id="brain-stage"
      data-expanded={expanded ? "true" : "false"}
      className="stage-grid-bg relative flex min-h-[450px] w-full flex-col justify-center overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-stage)] shadow-inner sm:min-h-[540px] lg:h-full"
    >
      {/* Soft Rosy Radial Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(232,121,155,0.14)_0%,transparent_64%)]"
      />

      {/* Persistent 3D Brain Canvas (centered -> framed ghost backdrop behind graph) */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
          expanded ? "pointer-events-none pt-14 pb-32" : ""
        }`}
      >
        <div
          className={`w-full transition-all duration-500 ${
            expanded ? "h-full" : "h-[360px] sm:h-[440px]"
          }`}
        >
          <Brain3DCanvas onActivate={openGraph} ghostMode={expanded} />
        </div>
      </div>

      {/* Mobile-Only Patrolling Buddy + Tap Cue (desktop keeps cursor-chasing Mr. Cursor) */}
      {!expanded && <MobilePatrolBuddy onTap={openGraph} />}

      {/* Obsidian Neural Constellation Overlay when expanded */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            key="skill-constellation"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3 }}
            className="relative z-20 h-full w-full"
          >
            <NeuralSkillGraph
              selectedSkillId={selectedSkillId}
              onSelectSkill={setSelectedSkillId}
              onHoverSkill={setHoveredSkillLabel}
              onBackToBrain={() => setExpandedState(false)}
              companionSlot={
                <div className="inline-flex w-28 items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-2 py-0.5">
                  <PixelSprite size={16} />
                  <span className="font-mono truncate text-[10px] font-medium text-[var(--text-secondary)]">
                    {hoveredSkillLabel ? hoveredSkillLabel : "Select node"}
                  </span>
                </div>
              }
              compact
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
