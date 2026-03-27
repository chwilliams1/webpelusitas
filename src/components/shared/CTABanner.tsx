"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function CTABanner() {
  return (
    <section className="py-16 px-4 relative overflow-hidden bg-secondary/10">
      {/* Decorative elements */}
      <div className="absolute top-4 left-8 w-16 h-16 rounded-full bg-primary/20" />
      <div className="absolute bottom-4 right-12 w-12 h-12 rounded-full bg-mint/20" />
      <div className="absolute top-1/2 left-1/4 w-8 h-8 rounded-full bg-accent/15" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto text-center"
      >
        <h2 className="font-[var(--font-fredoka)] text-2xl md:text-3xl lg:text-4xl font-bold text-warm-gray mb-4">
          ¿Quieres conocernos?
        </h2>
        <p className="text-warm-gray-light text-base md:text-lg mb-8">
          Agenda una visita gratuita y descubre por qué somos la mejor opción
          para el futuro de tu hijo.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/admision"
            className="px-8 py-3.5 bg-accent text-white font-bold rounded-[var(--radius-button)] hover:bg-accent-dark transition-all duration-200 hover:scale-105 text-base"
          >
            Agenda una Visita
          </Link>
          <Link
            href="/contacto"
            className="px-8 py-3.5 border-2 border-warm-gray text-warm-gray font-bold rounded-[var(--radius-button)] hover:bg-warm-gray hover:text-white transition-all duration-200 text-base"
          >
            Contáctanos
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
