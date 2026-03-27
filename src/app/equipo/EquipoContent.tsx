"use client";

import { motion } from "framer-motion";
import { teamMembers } from "@/lib/constants";
import SectionTitle from "@/components/shared/SectionTitle";
import CTABanner from "@/components/shared/CTABanner";

const categoryColors: Record<string, string> = {
  direccion: "#FF6B6B",
  educadoras: "#7EC8E3",
  tecnicos: "#4ECDC4",
  especialistas: "#FFC857",
};

const categoryLabels: Record<string, string> = {
  direccion: "Dirección",
  educadoras: "Educadoras",
  tecnicos: "Técnicos en Párvulos",
  especialistas: "Especialistas",
};

const categories = ["direccion", "educadoras", "tecnicos", "especialistas"];

export default function EquipoContent() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-16 md:py-24 px-4 bg-accent/5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-[var(--font-fredoka)] text-4xl md:text-5xl lg:text-6xl font-bold text-warm-gray mb-6">
              Nuestro <span className="text-accent">Equipo</span>
            </h1>
            <p className="text-warm-gray-light text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
              Profesionales apasionados, capacitados y comprometidos con el desarrollo integral de cada niño.
              Nuestro equipo es nuestra mayor fortaleza.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team by category */}
      {categories.map((category) => {
        const members = teamMembers.filter((m) => m.category === category);
        if (members.length === 0) return null;
        const color = categoryColors[category];

        return (
          <section key={category} className="py-12 md:py-16 px-4">
            <div className="max-w-7xl mx-auto">
              <SectionTitle
                title={categoryLabels[category]}
                color={color}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {members.map((member, index) => (
                  <motion.div
                    key={member.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="bg-white rounded-[var(--radius-card)] p-6 shadow-sm hover:shadow-md transition-all group text-center"
                  >
                    {/* Avatar */}
                    <div className="relative mx-auto w-24 h-24 mb-4">
                      <div
                        className="w-full h-full rounded-full flex items-center justify-center text-white font-bold text-xl group-hover:scale-105 transition-transform duration-300"
                        style={{ backgroundColor: color }}
                      >
                        {member.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                      </div>
                    </div>

                    <h3 className="font-[var(--font-fredoka)] text-lg font-bold text-warm-gray">
                      {member.name}
                    </h3>
                    <p className="font-semibold text-sm mb-1" style={{ color }}>
                      {member.role}
                    </p>
                    <p className="text-warm-gray-light text-xs mb-1">{member.title}</p>
                    <p className="text-warm-gray-light text-xs mb-3">
                      {member.experience} de experiencia
                    </p>

                    {/* Hover quote */}
                    <div className="overflow-hidden">
                      <p className="text-warm-gray-light text-xs italic opacity-0 group-hover:opacity-100 transition-opacity duration-300 border-t border-gray-100 pt-3 mt-1">
                        &ldquo;{member.phrase}&rdquo;
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <CTABanner />
    </div>
  );
}
