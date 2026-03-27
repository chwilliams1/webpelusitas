"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Baby, Blocks, Backpack, Clock, Users, Target, CheckCircle, Music, Palette, Globe, Leaf } from "lucide-react";
import { programs } from "@/lib/constants";
import { cn } from "@/lib/utils";
import SectionTitle from "@/components/shared/SectionTitle";
import CTABanner from "@/components/shared/CTABanner";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const iconMap: Record<string, React.ComponentType<any>> = {
  baby: Baby,
  blocks: Blocks,
  backpack: Backpack,
};

const activityIcons = [Music, Palette, Globe, Leaf, Users];

export default function ProgramasContent() {
  const [activeTab, setActiveTab] = useState(0);
  const program = programs[activeTab];
  const Icon = iconMap[program.icon];

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-16 md:py-24 px-4 bg-secondary/5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-[var(--font-fredoka)] text-4xl md:text-5xl lg:text-6xl font-bold text-warm-gray mb-6">
              Nuestros <span className="text-secondary">Programas</span>
            </h1>
            <p className="text-warm-gray-light text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
              Cada etapa del desarrollo infantil tiene necesidades únicas. Nuestros programas están diseñados
              para potenciar al máximo las capacidades de tu hijo en un ambiente de cariño y juego.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Tab buttons */}
          <div className="flex flex-col sm:flex-row gap-3 mb-10">
            {programs.map((p, i) => {
              const TabIcon = iconMap[p.icon];
              return (
                <button
                  key={p.id}
                  onClick={() => setActiveTab(i)}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-3 px-6 py-4 rounded-[var(--radius-card)] font-bold transition-all duration-200 text-base",
                    activeTab === i
                      ? "text-white shadow-lg scale-105"
                      : "bg-white text-warm-gray-light hover:shadow-md"
                  )}
                  style={activeTab === i ? { backgroundColor: p.color } : undefined}
                >
                  {TabIcon && <TabIcon size={24} />}
                  <span>{p.title}</span>
                  <span className="text-xs opacity-80">({p.ageRange})</span>
                </button>
              );
            })}
          </div>

          {/* Tab content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-white rounded-[var(--radius-card)] p-8 md:p-10 shadow-sm">
                {/* Header */}
                <div className="flex flex-col md:flex-row items-start gap-6 mb-8">
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${program.color}20` }}
                  >
                    {Icon && <Icon size={40} style={{ color: program.color }} />}
                  </div>
                  <div>
                    <h2 className="font-[var(--font-fredoka)] text-3xl font-bold text-warm-gray mb-2">
                      {program.title}
                    </h2>
                    <span
                      className="inline-block text-sm font-bold px-3 py-1 rounded-full mb-3"
                      style={{ backgroundColor: `${program.color}15`, color: program.color }}
                    >
                      {program.ageRange}
                    </span>
                    <p className="text-warm-gray-light leading-relaxed">
                      {program.description}
                    </p>
                  </div>
                </div>

                {/* Details grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {/* Schedule & Ratio */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-warm-white">
                      <Clock size={20} style={{ color: program.color }} />
                      <div>
                        <p className="font-bold text-warm-gray text-sm">Horario</p>
                        <p className="text-warm-gray-light text-sm">{program.schedule}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-warm-white">
                      <Users size={20} style={{ color: program.color }} />
                      <div>
                        <p className="font-bold text-warm-gray text-sm">Ratio</p>
                        <p className="text-warm-gray-light text-sm">{program.ratio}</p>
                      </div>
                    </div>
                  </div>

                  {/* Objectives */}
                  <div className="p-4 rounded-xl bg-warm-white">
                    <div className="flex items-center gap-2 mb-3">
                      <Target size={20} style={{ color: program.color }} />
                      <p className="font-bold text-warm-gray text-sm">Objetivos de Aprendizaje</p>
                    </div>
                    <ul className="space-y-2">
                      {program.objectives.map((obj) => (
                        <li key={obj} className="flex items-center gap-2 text-warm-gray-light text-sm">
                          <CheckCircle size={14} style={{ color: program.color }} className="shrink-0" />
                          {obj}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Activities */}
                <div>
                  <h3 className="font-[var(--font-fredoka)] text-xl font-bold text-warm-gray mb-4">
                    Actividades del Programa
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                    {program.activities.map((activity, i) => {
                      const ActivityIcon = activityIcons[i % activityIcons.length];
                      return (
                        <div
                          key={activity}
                          className="flex flex-col items-center gap-2 p-4 rounded-xl text-center"
                          style={{ backgroundColor: `${program.color}08` }}
                        >
                          <ActivityIcon size={24} style={{ color: program.color }} />
                          <span className="text-xs font-semibold text-warm-gray">{activity}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Extra activities */}
      <section className="py-16 md:py-24 px-4 bg-primary/5">
        <div className="max-w-5xl mx-auto">
          <SectionTitle
            title="Talleres Extraprogramáticos"
            subtitle="Actividades adicionales para complementar el desarrollo integral de tu hijo."
            color="#FFC857"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Globe, title: "Inglés", desc: "Inmersión desde los 2 años con profesores especializados.", color: "#7EC8E3" },
              { icon: Music, title: "Música", desc: "Desarrollo auditivo, ritmo y expresión musical.", color: "#FF6B6B" },
              { icon: Users, title: "Psicomotricidad", desc: "Desarrollo motor grueso y fino a través del movimiento.", color: "#4ECDC4" },
              { icon: Leaf, title: "Huerto Escolar", desc: "Contacto con la naturaleza y educación ambiental.", color: "#FFC857" },
            ].map((item, index) => {
              const ItemIcon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white rounded-[var(--radius-card)] p-6 text-center shadow-sm hover:shadow-md transition-shadow"
                >
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ backgroundColor: `${item.color}15` }}
                  >
                    <ItemIcon size={28} style={{ color: item.color }} />
                  </div>
                  <h3 className="font-[var(--font-fredoka)] text-lg font-bold text-warm-gray mb-2">
                    {item.title}
                  </h3>
                  <p className="text-warm-gray-light text-sm">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
