"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Camera, Palette, Music, Leaf, Star, Heart } from "lucide-react";
import SectionTitle from "../shared/SectionTitle";

const galleryItems = [
  { icon: Palette, label: "Taller de Arte", color: "#FF6B6B" },
  { icon: Music, label: "Clase de Música", color: "#7EC8E3" },
  { icon: Leaf, label: "Huerto Escolar", color: "#4ECDC4" },
  { icon: Star, label: "Actividades Especiales", color: "#FFC857" },
  { icon: Heart, label: "Momentos Felices", color: "#FF6B6B" },
  { icon: Camera, label: "Eventos del Jardín", color: "#7EC8E3" },
];

export default function GalleryPreview() {
  return (
    <section className="py-16 md:py-24 px-4 bg-mint/5">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Galería de Momentos"
          subtitle="Cada día está lleno de momentos especiales que atesoramos."
          color="#4ECDC4"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6 mb-10">
          {galleryItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ scale: 1.03 }}
                className="aspect-square rounded-[var(--radius-card)] flex flex-col items-center justify-center gap-3 cursor-pointer transition-shadow hover:shadow-lg"
                style={{ backgroundColor: `${item.color}15` }}
              >
                <Icon size={40} style={{ color: item.color }} />
                <span className="font-semibold text-warm-gray text-sm text-center px-2">
                  {item.label}
                </span>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center">
          <Link
            href="/galeria"
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-mint text-mint font-bold rounded-[var(--radius-button)] hover:bg-mint hover:text-white transition-all duration-200"
          >
            Ver galería completa
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
