"use client";

import { motion } from "framer-motion";
import { Puzzle, Shield, Apple, Award, Globe, Palette } from "lucide-react";
import { benefits } from "@/lib/constants";
import SectionTitle from "../shared/SectionTitle";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const iconMap: Record<string, React.ComponentType<any>> = {
  puzzle: Puzzle,
  shield: Shield,
  apple: Apple,
  award: Award,
  globe: Globe,
  palette: Palette,
};

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 px-4 bg-secondary/5">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="¿Por qué elegirnos?"
          subtitle="Cada detalle de nuestro jardín está pensado para el bienestar y desarrollo integral de tu hijo."
          color="#4ECDC4"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = iconMap[benefit.icon];
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex gap-4 p-6 bg-white rounded-[var(--radius-card)] shadow-sm hover:shadow-md transition-shadow"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${benefit.color}20` }}
                >
                  {Icon && <Icon size={24} style={{ color: benefit.color }} />}
                </div>
                <div>
                  <h3 className="font-[var(--font-fredoka)] text-lg font-bold text-warm-gray mb-1">
                    {benefit.title}
                  </h3>
                  <p className="text-warm-gray-light text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
