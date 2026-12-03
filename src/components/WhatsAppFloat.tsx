"use client";

import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { useLang } from "@/lib/LangContext";

export default function WhatsAppFloat() {
  const { t, dir } = useLang();

  return (
    <motion.a
      href="https://wa.me/963966262458"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp.label}
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.4 }}
      className="group fixed bottom-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] py-3 px-4 text-black shadow-lg shadow-black/25 hover:brightness-105 active:scale-95 transition-all"
      style={{ [dir === "rtl" ? "left" : "right"]: "1.25rem" }}
      title={t.whatsapp.label}
    >
      <FaWhatsapp className="text-xl shrink-0" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-bold tracking-tight transition-all duration-300 group-hover:max-w-[12rem] group-hover:ms-1">
        {t.whatsapp.label}
      </span>
    </motion.a>
  );
}
