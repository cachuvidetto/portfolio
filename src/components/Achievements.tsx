"use client";

import { motion } from "framer-motion";
import { HiAcademicCap, HiBadgeCheck, HiServer, HiCode } from "react-icons/hi";
import { useLang } from "@/lib/LangContext";

const ICONS: Record<string, typeof HiAcademicCap> = {
  academic: HiAcademicCap,
  badge: HiBadgeCheck,
  server: HiServer,
  code: HiCode,
};

export default function Achievements() {
  const { t, dir } = useLang();

  return (
    <section id="achievements" className="section-container" dir={dir}>
      <div className="mb-14">
        <span className="text-[var(--color-text-muted)] font-mono text-xs uppercase tracking-[0.2em]">
          {t.achievements.label}
        </span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] mt-3">
          {t.achievements.title1}
          <span className="accent-gradient">{t.achievements.title2}</span>
        </h2>
        <p className="text-[var(--color-text-secondary)] max-w-2xl mt-4 text-sm md:text-base leading-relaxed">
          {t.achievements.desc}
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {t.achievements.items.map((item, idx) => {
          const Icon = ICONS[item.icon] ?? HiBadgeCheck;

          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
              className="glass-card p-6 flex gap-4 group"
            >
              <div className="w-11 h-11 shrink-0 rounded-xl flex items-center justify-center border border-[var(--color-accent)]/25 bg-[var(--color-accent-dim)] text-[var(--color-accent)] transition-transform group-hover:scale-110">
                <Icon className="text-xl" />
              </div>
              <div>
                <h3 className="text-sm font-bold leading-snug">{item.title}</h3>
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-accent)] block mt-1">
                  {item.org}
                </span>
                <p className="text-xs leading-relaxed text-[var(--color-text-secondary)] mt-2">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
