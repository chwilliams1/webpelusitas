"use client";

import { motion } from "framer-motion";
import {
  Sunrise, Users, BookOpen, Sun, Utensils, Moon, Palette, Cookie, Heart,
} from "lucide-react";
import { dailySchedule } from "@/lib/constants";
import SectionTitle from "../shared/SectionTitle";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const iconMap: Record<string, React.ComponentType<any>> = {
  sunrise: Sunrise,
  users: Users,
  book: BookOpen,
  sun: Sun,
  utensils: Utensils,
  moon: Moon,
  palette: Palette,
  cookie: Cookie,
  heart: Heart,
};

export default function DailyTimeline() {
  return (
    <section className="py-16 md:py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Un Día en el Jardín"
          subtitle="Así viven nuestros pequeños exploradores cada jornada llena de aprendizaje y diversión."
          color="#FF6B6B"
        />

        {/* Horizontal scroll on mobile */}
        <div className="overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide">
          <div className="flex gap-4 min-w-max lg:min-w-0 lg:grid lg:grid-cols-9">
            {dailySchedule.map((item, index) => {
              const Icon = iconMap[item.icon];
              return (
                <motion.div
                  key={item.time}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="flex flex-col items-center text-center w-28 lg:w-auto shrink-0"
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3 shadow-sm"
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    {Icon && <Icon size={24} style={{ color: item.color }} />}
                  </div>
                  <span
                    className="text-xs font-bold px-2 py-0.5 rounded-full mb-1"
                    style={{ backgroundColor: `${item.color}15`, color: item.color }}
                  >
                    {item.time}
                  </span>
                  <h4 className="font-[var(--font-fredoka)] text-sm font-bold text-warm-gray mb-0.5">
                    {item.activity}
                  </h4>
                  <p className="text-warm-gray-light text-xs leading-tight">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
