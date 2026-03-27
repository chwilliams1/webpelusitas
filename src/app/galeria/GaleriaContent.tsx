"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Camera, Palette, Music, Leaf, Star, Heart, Home, PartyPopper, Dumbbell } from "lucide-react";
import { galleryItems, galleryCategories } from "@/lib/constants";
import { cn } from "@/lib/utils";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const categoryIcons: Record<string, React.ComponentType<any>> = {
  "Sala Cuna": Heart,
  "Nivel Medio": Palette,
  "Transición": Star,
  "Eventos": PartyPopper,
  "Instalaciones": Home,
};

const itemIcons = [Camera, Palette, Music, Leaf, Star, Heart, Home, PartyPopper, Dumbbell];

export default function GaleriaContent() {
  const [activeFilter, setActiveFilter] = useState("Todas");
  const [selectedItem, setSelectedItem] = useState<number | null>(null);

  const filtered =
    activeFilter === "Todas"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-16 md:py-24 px-4 bg-mint/5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-[var(--font-fredoka)] text-4xl md:text-5xl lg:text-6xl font-bold text-warm-gray mb-6">
              Nuestra <span className="text-mint">Galería</span>
            </h1>
            <p className="text-warm-gray-light text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
              Momentos especiales que capturan la alegría y el aprendizaje de nuestros pequeños exploradores.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-bold transition-all duration-200",
                  activeFilter === cat
                    ? "bg-mint text-white shadow-md"
                    : "bg-white text-warm-gray-light hover:bg-mint/10"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Gallery Grid (Masonry-like) */}
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            <AnimatePresence>
              {filtered.map((item, index) => {
                const ItemIcon = itemIcons[index % itemIcons.length];
                const heights = ["h-48", "h-64", "h-56", "h-72", "h-52"];
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    onClick={() => setSelectedItem(item.id)}
                    className={cn(
                      "rounded-[var(--radius-card)] flex flex-col items-center justify-center cursor-pointer hover:shadow-lg transition-shadow break-inside-avoid",
                      heights[index % heights.length]
                    )}
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    <ItemIcon size={36} style={{ color: item.color }} className="mb-2 opacity-60" />
                    <span className="font-semibold text-warm-gray text-sm text-center px-3">
                      {item.title}
                    </span>
                    <span className="text-xs text-warm-gray-light mt-1">{item.category}</span>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedItem !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[var(--radius-card)] p-8 max-w-lg w-full text-center relative"
            >
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Cerrar"
              >
                <X size={20} />
              </button>
              {(() => {
                const item = galleryItems.find((g) => g.id === selectedItem);
                if (!item) return null;
                return (
                  <>
                    <div
                      className="w-full h-64 rounded-xl flex items-center justify-center mb-4"
                      style={{ backgroundColor: `${item.color}15` }}
                    >
                      <Camera size={64} style={{ color: item.color }} className="opacity-40" />
                    </div>
                    <h3 className="font-[var(--font-fredoka)] text-xl font-bold text-warm-gray">
                      {item.title}
                    </h3>
                    <p className="text-warm-gray-light text-sm">{item.category}</p>
                    <p className="text-warm-gray-light text-xs mt-2 italic">
                      Foto de ejemplo — será reemplazada por una imagen real
                    </p>
                  </>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
