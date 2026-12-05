"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  HiArrowLeft, HiArrowRight, HiExternalLink, HiPlay, HiSun, HiMoon,
} from "react-icons/hi";
import { SiGithub } from "react-icons/si";
import { useLang } from "@/lib/LangContext";
import { useTheme } from "@/lib/ThemeContext";
import { PROJECT_ICONS } from "@/lib/projectIcons";
import type { Project, ProjectType } from "@/lib/projects";

const TYPE_LABELS: Record<ProjectType, "filterWeb" | "filterMobile" | "filterErp" | "filterDesktop"> = {
  web: "filterWeb",
  mobile: "filterMobile",
  erp: "filterErp",
  desktop: "filterDesktop",
};

export default function ProjectDetail({ project }: { project: Project }) {
  const { t, dir, locale, toggleLocale } = useLang();
  const { theme, toggleTheme } = useTheme();
  const Icon = PROJECT_ICONS[project.icon];

  return (
    <div dir={dir} className="min-h-screen">
      {/* ═══ HEADER ═══ */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--color-nav-bg)] backdrop-blur-md border-b border-[var(--color-border)]">
        <div className="max-w-4xl mx-auto px-6 py-3 flex items-center justify-between gap-4">
          <Link href="/#projects" className="flex items-center gap-2 group text-xs font-semibold">
            {dir === "rtl" ? (
              <HiArrowRight className="text-base transition-transform group-hover:translate-x-0.5" />
            ) : (
              <HiArrowLeft className="text-base transition-transform group-hover:-translate-x-0.5" />
            )}
            <span className="text-[var(--color-text-secondary)] group-hover:text-[var(--color-text-primary)] transition-colors">
              {t.projects.backToProjects}
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-lg border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-all cursor-pointer"
            >
              {theme === "dark" ? <HiSun className="text-base" /> : <HiMoon className="text-base" />}
            </button>
            <button
              onClick={toggleLocale}
              className="px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-all cursor-pointer"
            >
              {locale === "en" ? "عربي" : "EN"}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 pt-28 pb-24">
        {/* ═══ HERO ═══ */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-wrap items-center gap-2 mb-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.15em] bg-[var(--color-accent-dim)] text-[var(--color-accent)]">
              <Icon className="text-xs" />
              {t.projects[TYPE_LABELS[project.type]]}
            </span>
            <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.15em] border border-[var(--color-border)] text-[var(--color-text-muted)]">
              {project.badge[locale]}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] leading-tight">
            {project.title[locale]}
          </h1>
          <p className="text-[var(--color-accent)] font-semibold text-sm md:text-base mt-2">
            {project.subtitle[locale]}
          </p>
          <p className="text-[var(--color-text-secondary)] leading-relaxed mt-6 text-sm md:text-base">
            {project.desc[locale]}
          </p>

          {/* Links */}
          <div className="flex flex-wrap gap-2.5 mt-8">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-[var(--color-accent)] text-black hover:brightness-110 shadow-sm transition-all active:scale-95"
              >
                <HiExternalLink className="text-sm" />
                {t.projects.visitLive}
              </a>
            )}
            {project.videoUrl && (
              <a
                href={project.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold border border-[var(--color-border)] text-[var(--color-text-primary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] bg-[var(--color-bg-card)] transition-all"
              >
                <HiPlay className="text-sm text-red-500" />
                {t.projects.watchVideo}
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-border-hover)] bg-[var(--color-bg-card)] transition-all"
              >
                <SiGithub className="text-sm" />
                {t.projects.source}
              </a>
            )}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-7">
            {project.tags.map((tag) => (
              <span key={tag} className="tag-pill">{tag}</span>
            ))}
          </div>
        </motion.div>

        {/* ═══ DEMO VIDEO ═══ */}
        {project.videoEmbedId && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className={`mt-8 rounded-2xl overflow-hidden border border-[var(--color-border)] bg-black/50 shadow-inner ${
              project.videoAspect === "vertical"
                ? "mx-auto w-full max-w-[320px] aspect-[9/16]"
                : "w-full aspect-video"
            }`}
          >
            <iframe
              className="w-full h-full"
              src={`https://www.youtube-nocookie.com/embed/${project.videoEmbedId}`}
              title={`${project.title.en} demo video`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
            />
          </motion.div>
        )}

        {/* ═══ SECTIONS ═══ */}
        {project.sections && project.sections.length > 0 && (
          <div className="mt-14 space-y-5">
            <h2 className="text-xl font-bold tracking-tight">{t.projects.highlights}</h2>
            {project.sections.map((section, idx) => (
              <motion.div
                key={section.title.en}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05, duration: 0.45 }}
                className="glass-card p-6 md:p-8"
              >
                <h3 className="text-base font-bold flex items-center gap-3 mb-4">
                  <span className="w-7 h-7 shrink-0 rounded-lg bg-[var(--color-accent-dim)] text-[var(--color-accent)] font-mono text-[11px] flex items-center justify-center">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  {section.title[locale]}
                </h3>
                <ul className="space-y-2.5">
                  {section.items.map((item) => (
                    <li
                      key={item.en}
                      className="flex gap-3 text-sm leading-relaxed text-[var(--color-text-secondary)]"
                    >
                      <span className="mt-[0.45rem] w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] shrink-0" />
                      <span>{item[locale]}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        )}

        {/* ═══ FOOTER CTA ═══ */}
        <div className="mt-14 flex flex-wrap gap-3">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-[var(--color-text-primary)] text-[var(--color-bg)] hover:opacity-90 transition-all active:scale-95"
          >
            {dir === "rtl" ? <HiArrowRight /> : <HiArrowLeft />}
            {t.projects.backToProjects}
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)]/40 transition-all"
          >
            {t.contact.label.replace("── ", "")}
          </Link>
        </div>
      </main>
    </div>
  );
}
