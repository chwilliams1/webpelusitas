"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Baby, Blocks, Backpack } from "lucide-react";
import { programs } from "@/lib/constants";
import SectionTitle from "../shared/SectionTitle";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const iconMap: Record<string, React.ComponentType<any>> = {
  baby: Baby,
  blocks: Blocks,
  backpack: Backpack,
};

export default function Programs() {
  return (
    <section className="py-16 md:py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Nuestros Programas"
          subtitle="Cada etapa del crecimiento merece atención especializada. Descubre el programa ideal para tu hijo."
          color="#7EC8E3"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {programs.map((program, index) => {
            const Icon = iconMap[program.icon];
            return (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-[var(--radius-card)] p-8 shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 group"
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110 duration-300"
                  style={{ backgroundColor: `${program.color}20` }}
                >
                  {Icon && <Icon size={32} style={{ color: program.color }} />}
                </div>

                <h3 className="font-[var(--font-fredoka)] text-2xl font-bold text-warm-gray mb-1">
                  {program.title}
                </h3>
                <span
                  className="inline-block text-sm font-bold px-3 py-1 rounded-full mb-4"
                  style={{
                    backgroundColor: `${program.color}15`,
                    color: program.color,
                  }}
                >
                  {program.ageRange}
                </span>
                <p className="text-warm-gray-light text-sm leading-relaxed mb-6">
                  {program.description}
                </p>
                <Link
                  href="/programas"
                  className="inline-flex items-center text-sm font-bold transition-colors"
                  style={{ color: program.color }}
                >
                  Ver más
                  <svg className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
