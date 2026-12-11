import { Github, Linkedin, Mail, FileCode2 } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const ICON_MAP: Record<string, typeof Github> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  "Dev.to": FileCode2,
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-orange-500/25 bg-[#fb923c]/78 text-[#121417] backdrop-blur-md transition-colors duration-200 dark:border-amber-500/25 dark:bg-amber-500/14 dark:text-[var(--text-primary)]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-5 text-xs sm:flex-row sm:px-6 lg:px-8">
        <p className="text-center font-medium sm:text-left">
          Built by{" "}
          <span className="font-bold dark:text-[var(--accent)]">{PROFILE.name}</span> · © {year}{" "}
          All rights reserved.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {PROFILE.socials.map((social) => {
            const Icon = ICON_MAP[social.label] ?? Github;
            return (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/45 bg-white/35 px-3 py-1.5 text-xs font-semibold text-[#121417] shadow-2xs backdrop-blur-md transition hover:bg-white/55 dark:border-amber-400/25 dark:bg-amber-500/12 dark:text-[var(--text-primary)] dark:hover:border-[var(--accent)] dark:hover:bg-amber-500/22"
              >
                <Icon className="size-3.5" />
                <span>{social.label}</span>
              </a>
            );
          })}
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/45 bg-white/35 px-3 py-1.5 text-xs font-semibold text-[#121417] shadow-2xs backdrop-blur-md transition hover:bg-white/55 dark:border-amber-400/25 dark:bg-amber-500/12 dark:text-[var(--text-primary)] dark:hover:border-[var(--accent)] dark:hover:bg-amber-500/22"
          >
            <Mail className="size-3.5" />
            <span>Email</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
