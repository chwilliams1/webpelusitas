"use client";

import { motion } from "framer-motion";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  color?: string;
  centered?: boolean;
}

export default function SectionTitle({ title, subtitle, color = "#FFC857", centered = true }: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className={`mb-10 md:mb-14 ${centered ? "text-center" : ""}`}
    >
      <h2 className="font-[var(--font-fredoka)] text-3xl md:text-4xl lg:text-5xl font-bold text-warm-gray mb-3">
        {title}
      </h2>
      {subtitle && (
        <p className="text-warm-gray-light text-base md:text-lg max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
      <div className="flex items-center justify-center gap-2 mt-4">
        <span className="block h-1 w-8 rounded-full" style={{ backgroundColor: color }} />
        <span className="block h-1.5 w-16 rounded-full" style={{ backgroundColor: color }} />
        <span className="block h-1 w-8 rounded-full" style={{ backgroundColor: color }} />
      </div>
    </motion.div>
  );
}
