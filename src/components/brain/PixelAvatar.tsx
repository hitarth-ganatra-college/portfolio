import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

interface PixelSpriteProps {
  facingLeft?: boolean;
  isWalking?: boolean;
  walkFrame?: number;
  pointing?: boolean;
  size?: number;
}

export function PixelSprite({
  facingLeft = false,
  isWalking = false,
  walkFrame = 0,
  pointing = false,
  size = 40,
}: PixelSpriteProps) {
  return (
    <div
      className="w-fit"
      style={{
        transform: `scaleX(${facingLeft ? -1 : 1}) translateY(${!isWalking && walkFrame === 1 ? -2 : 0}px)`,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
        className="pixelated drop-shadow-sm"
      >
        <rect x="4" y="15" width="8" height="1" fill="var(--sprite-shadow)" />
        <rect x="5" y="1" width="6" height="1" fill="var(--sprite-hair)" />
        <rect x="4" y="2" width="8" height="2" fill="var(--sprite-hair)" />
        <rect x="4" y="4" width="8" height="4" fill="#FDBA74" />
        <rect x="6" y="5" width="1" height="2" fill="#0F172A" />
        <rect x="9" y="5" width="1" height="2" fill="#0F172A" />
        <rect x="4" y="8" width="8" height="4" fill="var(--accent)" />
        <rect x="6" y="9" width="4" height="2" fill="var(--accent-hover)" />
        {pointing ? (
          <>
            <rect x="2" y="5" width="2" height="4" fill="var(--accent)" />
            <rect x="2" y="4" width="2" height="1" fill="#FDBA74" />
          </>
        ) : (
          <>
            <rect x="3" y="8" width="1" height="3" fill="var(--accent)" />
            <rect x="3" y="11" width="1" height="1" fill="#FDBA74" />
          </>
        )}
        <rect x="12" y="8" width="1" height="3" fill="var(--accent)" />
        <rect x="12" y="11" width="1" height="1" fill="#FDBA74" />
        <rect x="5" y="12" width="6" height="1" fill="var(--sprite-pants)" />
        {isWalking && walkFrame === 1 ? (
          <>
            <rect x="4" y="13" width="2" height="2" fill="var(--sprite-legs)" />
            <rect x="10" y="13" width="2" height="2" fill="var(--sprite-legs)" />
          </>
        ) : (
          <>
            <rect x="5" y="13" width="2" height="2" fill="var(--sprite-legs)" />
            <rect x="9" y="13" width="2" height="2" fill="var(--sprite-legs)" />
          </>
        )}
      </svg>
    </div>
  );
}

function getBrainIdleAnchor(): { x: number; y: number } {
  if (typeof window === "undefined") return { x: 140, y: 420 };
  const stage = document.getElementById("brain-stage");
  if (stage) {
    const rect = stage.getBoundingClientRect();
    return {
      x: Math.max(120, rect.left + rect.width * 0.2),
      y: Math.max(120, Math.min(window.innerHeight - 90, rect.top + rect.height * 0.68)),
    };
  }
  return { x: 80, y: window.innerHeight - 130 };
}

function getPagePrompt(pathname: string, isIdle: boolean): string {
  if (pathname === "/") {
    return isIdle ? "Plzzzz click the brain!, it's just here... ->" : "Click the brain!" ;
  }
  if (pathname.startsWith("/projects")) return "Check live sites!";
  if (pathname === "/skillset") return "Inspect a skill!";
  if (pathname === "/experiences") return "Building my way up";
  if (pathname === "/about-me") return "Meet Hitarth!";
  if (pathname === "/contact") return "Say hello!";
  return "Exploring...";
}

/**
 * Global viewport-wide pixel companion that follows the cursor across the entire body,
 * positioned neatly below the pointer so its speech bubble stays clearly visible.
 */
export function PixelAvatar() {
  const { pathname } = useLocation();
  const [pos, setPos] = useState<{ x: number; y: number }>(() => getBrainIdleAnchor());
  const [facingLeft, setFacingLeft] = useState(true);
  const [isWalking, setIsWalking] = useState(false);
  const [walkFrame, setWalkFrame] = useState(0);
  const [isIdleHint, setIsIdleHint] = useState(true);
  const [hasMouseMoved, setHasMouseMoved] = useState(false);
  const [brainExpanded, setBrainExpanded] = useState(false);
  const [isTouchOnly, setIsTouchOnly] = useState(false);

  const targetRef = useRef(getBrainIdleAnchor());
  const currentRef = useRef({ ...targetRef.current });
  const lastMoveTimeRef = useRef(Date.now());
  const hasMouseMovedRef = useRef(false);

  // Detect touch-only devices so Mr. Cursor doesn't sit frozen where there is no cursor
  useEffect(() => {
    const mq = window.matchMedia("(hover: none), (pointer: coarse)");
    const sync = () => setIsTouchOnly(mq.matches && !hasMouseMovedRef.current);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Sync with brain-stage expansion state on Home so it docks cleanly inside the HUD bar
  useEffect(() => {
    const checkBrainState = () => {
      const stage = document.getElementById("brain-stage");
      const expanded = stage?.getAttribute("data-expanded") === "true";
      setBrainExpanded(Boolean(expanded && pathname === "/"));
    };
    checkBrainState();
    const observer = new MutationObserver(checkBrainState);
    const stage = document.getElementById("brain-stage");
    if (stage) {
      observer.observe(stage, { attributes: true, attributeFilter: ["data-expanded"] });
    }
    return () => observer.disconnect();
  }, [pathname]);

  // Reset idle anchor on route, resize, or scroll when mouse hasn't taken over
  useEffect(() => {
    const syncIdle = () => {
      if (!hasMouseMovedRef.current && pathname === "/") {
        const anchor = getBrainIdleAnchor();
        targetRef.current = anchor;
        currentRef.current = { ...anchor };
        setPos(anchor);
        setIsIdleHint(true);
      }
    };

    const raf = requestAnimationFrame(syncIdle);
    window.addEventListener("resize", syncIdle);
    window.addEventListener("scroll", syncIdle, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", syncIdle);
      window.removeEventListener("scroll", syncIdle);
    };
  }, [pathname]);

  // Track mouse movement across the whole document body
  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;

      hasMouseMovedRef.current = true;
      setHasMouseMoved(true);
      setIsTouchOnly(false);
      lastMoveTimeRef.current = Date.now();
      setIsIdleHint(false);

      // Anchor neatly below and slightly right of the cursor tip
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      targetRef.current = {
        x: Math.min(vw - 80, Math.max(56, e.clientX + 20)),
        y: Math.min(vh - 76, Math.max(76, e.clientY + 26)),
      };
    };

    const handleLeaveWindow = () => {
      if (pathname === "/") {
        targetRef.current = getBrainIdleAnchor();
        setIsIdleHint(true);
      }
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeaveWindow);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeaveWindow);
    };
  }, [pathname]);

  // Smooth spring/lerp loop
  useEffect(() => {
    let rafId = 0;

    const tick = () => {
      const now = Date.now();
      if (hasMouseMovedRef.current && now - lastMoveTimeRef.current > 1000) {
        setIsIdleHint(true);
        if (pathname === "/") {
          const stage = document.getElementById("brain-stage");
          if (stage && stage.getAttribute("data-expanded") !== "true") {
            targetRef.current = getBrainIdleAnchor();
          }
        }
      }

      const dx = targetRef.current.x - currentRef.current.x;
      const dy = targetRef.current.y - currentRef.current.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 0.75) {
        currentRef.current.x += dx * 0.1;
        currentRef.current.y += dy * 0.1;
        if (Math.abs(dx) > 0.5) {
          setFacingLeft(dx < 0);
        }
        setIsWalking(true);
        setPos({ x: currentRef.current.x, y: currentRef.current.y });
      } else {
        setIsWalking(false);
        if (isIdleHint && pathname === "/") {
          setFacingLeft(true);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [pathname, isIdleHint]);

  useEffect(() => {
    const interval = setInterval(() => {
      setWalkFrame((f) => (f + 1) % 2);
    }, isWalking ? 140 : 480);
    return () => clearInterval(interval);
  }, [isWalking]);

  // Hide on touch-only devices, non-Home before mouse moves, and when Home graph is docked
  if (isTouchOnly) return null;
  if (brainExpanded) return null;
  if (!hasMouseMoved && pathname !== "/") return null;

  const bubbleText = getPagePrompt(pathname, isIdleHint);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed z-50 hidden -translate-x-1/2 select-none md:block"
      style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
    >
      <div className="mb-1 flex justify-center">
        <span className="font-mono whitespace-nowrap rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)]/95 px-2 py-0.5 text-[10px] font-medium text-[var(--text-primary)] shadow-sm">
          {bubbleText}
        </span>
      </div>

      <div className="flex justify-center">
        <PixelSprite
          facingLeft={facingLeft}
          isWalking={isWalking}
          walkFrame={walkFrame}
          pointing={!isWalking && pathname === "/"}
          size={36}
        />
      </div>
    </div>
  );
}

/**
 * Mobile-only patrolling pixel companion walking gently along the bottom of the brain card
 * and pausing briefly to point up at the 3D brain (desktop keeps full cursor chasing).
 */
export function MobilePatrolBuddy({ onTap }: { onTap: () => void }) {
  const [x, setX] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);
  const [walkFrame, setWalkFrame] = useState(0);
  const pausedRef = useRef(false);

  useEffect(() => {
    let rafId = 0;
    let posX = 0;
    let direction: 1 | -1 = 1;
    let pauseUntil = 0;

    const tick = (now: number) => {
      if (now < pauseUntil) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      if (pausedRef.current) {
        pausedRef.current = false;
        setPaused(false);
      }
      posX += direction * 0.42;

      if (posX >= 44) {
        posX = 44;
        direction = -1;
        setDir(-1);
        pausedRef.current = true;
        setPaused(true);
        pauseUntil = now + 1100;
      } else if (posX <= -44) {
        posX = -44;
        direction = 1;
        setDir(1);
        pausedRef.current = true;
        setPaused(true);
        pauseUntil = now + 1100;
      }

      setX(posX);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setWalkFrame((f) => (f + 1) % 2);
    }, paused ? 420 : 160);
    return () => clearInterval(interval);
  }, [paused]);

  return (
    <button
      type="button"
      onClick={onTap}
      className="relative z-20 mt-auto flex flex-col items-center gap-1 pb-4 cursor-pointer focus:outline-none md:hidden"
      aria-label="Tap brain to explore skills"
    >
      <div className="flex h-9 w-36 items-end justify-center overflow-visible">
        <div style={{ transform: `translateX(${x.toFixed(1)}px)` }}>
          <PixelSprite
            facingLeft={dir === 1}
            isWalking={!paused}
            walkFrame={walkFrame}
            pointing={paused}
            size={30}
          />
        </div>
      </div>
      <span className="font-mono rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/90 px-3.5 py-1 text-[11px] font-medium text-[var(--text-primary)] shadow-xs backdrop-blur-md">
        Tap brain to explore skills
      </span>
    </button>
  );
}
