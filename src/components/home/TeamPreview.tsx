"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { teamMembers } from "@/lib/constants";
import SectionTitle from "../shared/SectionTitle";

const previewColors = ["#FF6B6B", "#7EC8E3", "#4ECDC4", "#FFC857"];

export default function TeamPreview() {
  const featured = teamMembers.slice(0, 4);

  return (
    <section className="py-16 md:py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Nuestro Equipo"
          subtitle="Profesionales apasionados por la educación infantil, dedicados al bienestar de tu hijo."
          color="#7EC8E3"
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 mb-10">
          {featured.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="text-center group"
            >
              {/* Avatar placeholder */}
              <div className="relative mx-auto w-28 h-28 md:w-36 md:h-36 mb-4">
                <div
                  className="w-full h-full rounded-full flex items-center justify-center text-white font-bold text-2xl md:text-3xl transition-transform group-hover:scale-105 duration-300"
                  style={{ backgroundColor: previewColors[index % previewColors.length] }}
                >
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                {/* Decorative ring */}
                <div
                  className="absolute inset-0 rounded-full border-4 border-dashed opacity-30 group-hover:opacity-60 transition-opacity duration-300"
                  style={{ borderColor: previewColors[index % previewColors.length] }}
                />
              </div>
              <h3 className="font-[var(--font-fredoka)] text-base md:text-lg font-bold text-warm-gray">
                {member.name}
              </h3>
              <p className="text-warm-gray-light text-sm">{member.role}</p>
              <p className="text-warm-gray-light text-xs mt-2 italic hidden md:block opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                &ldquo;{member.phrase}&rdquo;
              </p>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/equipo"
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-secondary text-secondary font-bold rounded-[var(--radius-button)] hover:bg-secondary hover:text-white transition-all duration-200"
          >
            Conoce al equipo completo
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
