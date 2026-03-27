"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { testimonials } from "@/lib/constants";
import SectionTitle from "../shared/SectionTitle";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-16 md:py-24 px-4 bg-accent/5">
      <div className="max-w-4xl mx-auto">
        <SectionTitle
          title="Lo Que Dicen las Familias"
          subtitle="La confianza de los padres es nuestro mayor orgullo."
          color="#FF6B6B"
        />

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-[var(--radius-card)] p-8 md:p-12 shadow-sm text-center"
            >
              <Quote size={40} className="text-accent/20 mx-auto mb-4" />

              <p className="text-warm-gray text-base md:text-lg leading-relaxed mb-6 italic">
                &ldquo;{testimonials[current].quote}&rdquo;
              </p>

              <div className="flex justify-center gap-1 mb-4">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <Star key={i} size={18} className="fill-primary text-primary" />
                ))}
              </div>

              {/* Avatar placeholder */}
              <div className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center text-white font-bold text-xl bg-secondary">
                {testimonials[current].name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)}
              </div>

              <h4 className="font-[var(--font-fredoka)] text-lg font-bold text-warm-gray">
                {testimonials[current].name}
              </h4>
              <p className="text-warm-gray-light text-sm">
                {testimonials[current].role}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={prev}
              className="p-2 rounded-full bg-white shadow-sm hover:shadow-md hover:bg-primary/10 transition-all"
              aria-label="Testimonio anterior"
            >
              <ChevronLeft size={20} className="text-warm-gray" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    i === current ? "bg-accent w-6" : "bg-gray-300"
                  }`}
                  aria-label={`Ir al testimonio ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-2 rounded-full bg-white shadow-sm hover:shadow-md hover:bg-primary/10 transition-all"
              aria-label="Testimonio siguiente"
            >
              <ChevronRight size={20} className="text-warm-gray" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
