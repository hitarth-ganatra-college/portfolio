import { useState, type FormEvent } from "react";
import { Check, Copy, ExternalLink, MapPin, Send } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { PROFILE } from "@/data/portfolio";

const MAP_COLS = [2871, 2872, 2873, 2874, 2875, 2876];
const MAP_ROWS = [1777, 1778, 1779, 1780];

export function Contact() {
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const mapService =
    theme === "dark" ? "World_Dark_Gray_Base" : "World_Light_Gray_Base";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry${name.trim() ? ` from ${name.trim()}` : ""}`
    );
    const body = encodeURIComponent(
      `${name.trim() ? `Name: ${name.trim()}\n` : ""}Reply Email: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section className="relative flex min-h-[calc(100vh-8.5rem)] w-full items-center overflow-hidden bg-[var(--bg-stage)] py-10">
      {/* Native Light/Dark Street Map Backdrop (Ahmedabad, India · z=12) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div
          className="absolute top-1/2 left-1/2 grid -translate-x-1/2 -translate-y-1/2 opacity-90 dark:opacity-85"
          style={{
            width: `${MAP_COLS.length * 256}px`,
            height: `${MAP_ROWS.length * 256}px`,
            gridTemplateColumns: `repeat(${MAP_COLS.length}, 256px)`,
            gridTemplateRows: `repeat(${MAP_ROWS.length}, 256px)`,
          }}
        >
          {MAP_ROWS.map((y) =>
            MAP_COLS.map((x) => (
              <img
                key={`${mapService}-${x}-${y}`}
                src={`https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/${mapService}/MapServer/tile/12/${y}/${x}`}
                alt=""
                width={256}
                height={256}
                draggable={false}
                className="block h-[256px] w-[256px]"
              />
            ))
          )}
        </div>

        {/* Soft edge fade + Ahmedabad marker pin */}
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg-primary)]/35 via-transparent to-[var(--bg-primary)]/45" />
        <div className="absolute top-[46%] left-[38%] hidden -translate-x-1/2 -translate-y-1/2 md:flex md:items-center md:gap-2">
          <div className="relative flex items-center justify-center">
            <span className="absolute size-8 animate-ping rounded-full bg-[var(--accent)]/35" />
            <span className="relative size-3.5 rounded-full border-2 border-white bg-[var(--accent)] shadow-md" />
          </div>
          <span className="font-mono rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/90 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-primary)] shadow-sm">
            Ahmedabad
          </span>
        </div>
      </div>

      {/* Foreground Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-start lg:px-8">
        {/* Top-Left Floating Location & Direct Email Card */}
        <div className="w-full max-w-xs rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/88 p-5 shadow-xl backdrop-blur-md">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 size-4 shrink-0 text-[var(--accent)]" />
            <div>
              <h2 className="font-display text-sm text-[var(--text-primary)]">
                {PROFILE.location}
              </h2>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">{PROFILE.email}</p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href="https://maps.google.com/?q=Ahmedabad,Gujarat,India"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-stage)]/80 px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent)]"
            >
              <ExternalLink className="size-3.5" />
              <span>Open in Maps</span>
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-stage)]/80 px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent)] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="size-3.5 text-emerald-500" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-3.5" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Floating Contact Form Card */}
        <form
          onSubmit={handleSubmit}
          className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/92 p-6 shadow-2xl backdrop-blur-md sm:p-8 md:ml-auto md:max-w-md"
        >
          <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--accent)]">
            Contact Me
          </span>
          <h1 className="font-display mt-1 text-2xl text-[var(--text-primary)]">
            Get in Touch
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
            Reach out for AI engineering roles, full-stack builds, or technical collaborations.
          </p>

          <div className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)]/90 px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)]/90 px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full resize-none rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)]/90 px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)] shadow-sm transition hover:bg-[var(--accent-hover)] cursor-pointer"
            >
              <Send className="size-4" />
              <span>Send Message</span>
            </button>

            {submitted && (
              <p className="rounded-xl bg-[var(--accent-soft)] px-3.5 py-2 text-xs font-medium text-[var(--accent)]">
                Message ready to send to {PROFILE.email}.
              </p>
            )}
          </div>
        </form>
      </div>

      {/* Subtle Map Attribution */}
      <span className="pointer-events-none absolute bottom-2 left-3 z-10 font-mono text-[10px] text-[var(--text-muted)] opacity-75">
        © Esri · OpenStreetMap
      </span>
    </section>
  );
}
