"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  HiServer, HiDatabase, HiDeviceMobile, HiCog,
  HiExternalLink, HiShieldCheck, HiLightningBolt,
  HiChartBar, HiPlay, HiArrowRight,
} from "react-icons/hi";
import { SiGithub } from "react-icons/si";
import { useLang } from "@/lib/LangContext";
import { PROJECTS, type ProjectType } from "@/lib/projects";
import { PROJECT_ICONS } from "@/lib/projectIcons";

const FILTERS: { key: "all" | ProjectType; labelKey: keyof ReturnType<typeof useLang>["t"]["projects"] }[] = [
  { key: "all", labelKey: "filterAll" },
  { key: "web", labelKey: "filterWeb" },
  { key: "mobile", labelKey: "filterMobile" },
  { key: "erp", labelKey: "filterErp" },
  { key: "desktop", labelKey: "filterDesktop" },
];

const TYPE_LABELS: Record<ProjectType, keyof ReturnType<typeof useLang>["t"]["projects"]> = {
  web: "filterWeb",
  mobile: "filterMobile",
  erp: "filterErp",
  desktop: "filterDesktop",
};

export default function Projects() {
  const { t, dir, locale } = useLang();
  const [filter, setFilter] = useState<"all" | ProjectType>("all");

  const viaticaFeatures = [
    { icon: HiServer, title: t.projects.feat1, desc: t.projects.feat1Desc },
    { icon: HiShieldCheck, title: t.projects.feat2, desc: t.projects.feat2Desc },
    { icon: HiDatabase, title: t.projects.feat3, desc: t.projects.feat3Desc },
    { icon: HiDeviceMobile, title: t.projects.feat4, desc: t.projects.feat4Desc },
    { icon: HiChartBar, title: t.projects.feat5, desc: t.projects.feat5Desc },
    { icon: HiCog, title: t.projects.feat6, desc: t.projects.feat6Desc },
  ];

  const featured = PROJECTS.find((project) => project.featured);
  const others = PROJECTS.filter((project) => !project.featured);
  const visible = others.filter((project) => filter === "all" || project.type === filter);

  return (
    <section id="projects" className="section-container" dir={dir}>
      <div className="mb-10">
        <span className="text-[var(--color-text-muted)] font-mono text-xs uppercase tracking-[0.2em]">
          {t.projects.label}
        </span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] mt-3">
          {t.projects.title1}{" "}
          <span className="accent-gradient">{t.projects.title2}</span>
        </h2>
      </div>

      {/* ═══ FILTERS ═══ */}
      <div className="flex flex-wrap items-center gap-2 mb-12">
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[var(--color-text-muted)] me-2">
          {t.projects.filterLabel}
        </span>
        {FILTERS.map((item) => {
          const active = filter === item.key;
          return (
            <button
              key={item.key}
              onClick={() => setFilter(item.key)}
              aria-pressed={active}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                active
                  ? "bg-[var(--color-accent)] text-black border-[var(--color-accent)] shadow-sm"
                  : "bg-[var(--color-bg-card)] text-[var(--color-text-secondary)] border-[var(--color-border)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-border-hover)]"
              }`}
            >
              {t.projects[item.labelKey]}
            </button>
          );
        })}
      </div>

      {/* ═══ FEATURED PROJECT ═══ */}
      {featured && filter === "all" && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="glass-card glow-teal p-6 sm:p-8 md:p-10 mb-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.15em] bg-[var(--color-accent-dim)] text-[var(--color-accent)] mb-3">
                  {t.projects.featured}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight">
                  {featured.title[locale]}
                </h3>
                <p className="text-[var(--color-text-secondary)] font-medium text-sm mt-1">
                  {featured.subtitle[locale]}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2.5">
                {featured.demoUrl && (
                  <a
                    href={featured.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-[var(--color-accent)] text-black hover:brightness-110 shadow-sm transition-all"
                  >
                    <HiExternalLink className="text-sm" />
                    {t.projects.liveDemo}
                  </a>
                )}

                {featured.videoUrl && (
                  <a
                    href={featured.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium border border-[var(--color-border)] text-[var(--color-text-primary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-all bg-[var(--color-bg-card)]"
                  >
                    <HiPlay className="text-sm text-red-500" />
                    {t.projects.watchVideo}
                  </a>
                )}

                {featured.githubUrl && (
                  <a
                    href={featured.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-border-hover)] transition-all bg-[var(--color-bg-card)]"
                  >
                    <SiGithub className="text-sm" />
                    {t.projects.source}
                  </a>
                )}

                <Link
                  href={`/projects/${featured.slug}`}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)]/40 transition-all bg-[var(--color-bg-card)]"
                >
                  {t.projects.details}
                  <HiArrowRight className={`text-sm ${dir === "rtl" ? "rotate-180" : ""}`} />
                </Link>
              </div>
            </div>

            <p className="text-[var(--color-text-secondary)] leading-relaxed max-w-3xl text-sm md:text-base mb-8">
              {featured.desc[locale]}
            </p>

            {/* Embedded YouTube Demo Video */}
            {featured.videoEmbedId && (
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-[var(--color-border)] bg-black/50 shadow-inner">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube-nocookie.com/embed/${featured.videoEmbedId}`}
                  title={`${featured.title.en} Demo`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            )}
          </div>

          {/* Architecture Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {viaticaFeatures.map((feat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className="group glass-card p-6"
              >
                <feat.icon className="text-2xl text-[var(--color-accent)] mb-3 transition-transform group-hover:scale-110" />
                <h4 className="text-sm font-bold mb-1.5">{feat.title}</h4>
                <p className="text-xs leading-relaxed text-[var(--color-text-secondary)]">{feat.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mt-6">
            {featured.tags.map((tech) => (
              <span key={tech} className="tag-pill">{tech}</span>
            ))}
          </div>
        </motion.div>
      )}

      {/* ═══ MORE PRODUCTION PROJECTS ═══ */}
      <div className="mb-8">
        <h3 className="text-xl font-bold tracking-tight text-[var(--color-text-primary)]">
          {t.projects.otherTitle}
        </h3>
      </div>

      {visible.length === 0 ? (
        <p className="text-sm text-[var(--color-text-muted)]">{t.projects.noProjects}</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {visible.map((project, idx) => {
            const Icon = PROJECT_ICONS[project.icon];

            return (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className="glass-card p-7 flex flex-col justify-between group hover:border-[var(--color-border-hover)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <Icon className="text-3xl text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] transition-colors" />
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[var(--color-accent-dim)] text-[var(--color-accent)]">
                      {project.badge[locale]}
                    </span>
                  </div>

                  <h4 className="text-xl font-bold tracking-tight text-[var(--color-text-primary)]">
                    {project.title[locale]}
                  </h4>
                  <span className="text-xs font-medium text-[var(--color-accent)] block mt-0.5">
                    {project.subtitle[locale]}
                  </span>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mt-3 mb-6">
                    {project.desc[locale]}
                  </p>
                </div>

                <div>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag-pill">{tag}</span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-[var(--color-border)]">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold border border-[var(--color-border)] text-[var(--color-text-primary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-all bg-[var(--color-bg-card)] shadow-sm"
                    >
                      {t.projects.details}
                      <HiArrowRight className={`text-sm ${dir === "rtl" ? "rotate-180" : ""}`} />
                    </Link>

                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[var(--color-accent)] text-black hover:brightness-110 transition-all shadow-sm"
                      >
                        <HiExternalLink className="text-sm" />
                        {t.projects.liveDemo}
                      </a>
                    )}

                    {project.videoUrl && (
                      <a
                        href={project.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold border border-[var(--color-border)] text-[var(--color-text-primary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-all bg-[var(--color-bg-card)] shadow-sm"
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
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-border-hover)] transition-all bg-[var(--color-bg-card)]"
                      >
                        <SiGithub className="text-sm" />
                        {t.projects.source}
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </section>
  );
}
