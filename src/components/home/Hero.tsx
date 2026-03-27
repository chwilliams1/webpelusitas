"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Award } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-warm-white pt-20">
      {/* Background SVG illustrations */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Sun */}
        <motion.svg
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="absolute top-20 right-10 md:right-20 w-24 h-24 md:w-40 md:h-40"
          viewBox="0 0 100 100"
        >
          <circle cx="50" cy="50" r="25" fill="#FFC857" opacity="0.8" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <line
              key={angle}
              x1={50 + 30 * Math.cos((angle * Math.PI) / 180)}
              y1={50 + 30 * Math.sin((angle * Math.PI) / 180)}
              x2={50 + 40 * Math.cos((angle * Math.PI) / 180)}
              y2={50 + 40 * Math.sin((angle * Math.PI) / 180)}
              stroke="#FFC857"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.6"
            />
          ))}
        </motion.svg>

        {/* Cloud 1 */}
        <motion.svg
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute top-32 left-10 w-32 md:w-48"
          viewBox="0 0 200 80"
        >
          <ellipse cx="60" cy="50" rx="50" ry="25" fill="#7EC8E3" opacity="0.2" />
          <ellipse cx="100" cy="40" rx="45" ry="30" fill="#7EC8E3" opacity="0.25" />
          <ellipse cx="140" cy="50" rx="40" ry="22" fill="#7EC8E3" opacity="0.2" />
        </motion.svg>

        {/* Cloud 2 */}
        <motion.svg
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="absolute top-48 right-1/4 w-24 md:w-36 hidden md:block"
          viewBox="0 0 200 80"
        >
          <ellipse cx="60" cy="50" rx="40" ry="20" fill="#7EC8E3" opacity="0.15" />
          <ellipse cx="100" cy="42" rx="38" ry="25" fill="#7EC8E3" opacity="0.2" />
          <ellipse cx="135" cy="50" rx="35" ry="18" fill="#7EC8E3" opacity="0.15" />
        </motion.svg>

        {/* Stars */}
        {[
          { x: "15%", y: "25%", size: 12, delay: 0.8 },
          { x: "75%", y: "65%", size: 10, delay: 1.0 },
          { x: "85%", y: "40%", size: 8, delay: 1.2 },
          { x: "25%", y: "75%", size: 14, delay: 0.9 },
        ].map((star, i) => (
          <motion.svg
            key={i}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: star.delay }}
            className="absolute"
            style={{ left: star.x, top: star.y, width: star.size * 2, height: star.size * 2 }}
            viewBox="0 0 24 24"
          >
            <path
              d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z"
              fill="#FFC857"
              opacity="0.4"
            />
          </motion.svg>
        ))}

        {/* Trees */}
        <svg className="absolute bottom-0 left-0 w-full h-32 md:h-48" viewBox="0 0 1200 200" preserveAspectRatio="none">
          {/* Grass hill */}
          <path d="M0,200 C200,140 400,170 600,150 C800,130 1000,160 1200,140 L1200,200 Z" fill="#4ECDC4" opacity="0.15" />
          <path d="M0,200 C300,160 500,180 700,170 C900,160 1100,175 1200,165 L1200,200 Z" fill="#4ECDC4" opacity="0.1" />
        </svg>

        {/* Rainbow */}
        <svg className="absolute bottom-20 right-0 w-48 md:w-72 opacity-20 hidden md:block" viewBox="0 0 200 100">
          <path d="M0,100 A100,100 0 0,1 200,100" fill="none" stroke="#FF6B6B" strokeWidth="6" />
          <path d="M10,100 A90,90 0 0,1 190,100" fill="none" stroke="#FFC857" strokeWidth="6" />
          <path d="M20,100 A80,80 0 0,1 180,100" fill="none" stroke="#4ECDC4" strokeWidth="6" />
          <path d="M30,100 A70,70 0 0,1 170,100" fill="none" stroke="#7EC8E3" strokeWidth="6" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative z-10">
        <div className="max-w-3xl">
          {/* JUNJI Badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-junji/10 text-junji px-4 py-2 rounded-full mb-6"
          >
            <Award size={18} />
            <span className="text-sm font-bold">Reconocido por JUNJI</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-[var(--font-fredoka)] text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-warm-gray leading-tight mb-6"
          >
            Donde cada niño{" "}
            <span className="text-primary">descubre</span>{" "}
            su mundo
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-warm-gray-light text-lg md:text-xl mb-8 max-w-xl leading-relaxed"
          >
            En Pequeños Exploradores, cada día es una aventura de aprendizaje.
            Acompañamos a tu hijo con cariño, metodología lúdica y un equipo 100% certificado.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="/admision"
              className="inline-flex items-center justify-center px-8 py-4 bg-accent text-white font-bold rounded-[var(--radius-button)] hover:bg-accent-dark transition-all duration-200 hover:scale-105 text-base md:text-lg shadow-lg shadow-accent/30"
            >
              Agenda una Visita
            </Link>
            <Link
              href="/programas"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-secondary text-secondary font-bold rounded-[var(--radius-button)] hover:bg-secondary hover:text-white transition-all duration-200 text-base md:text-lg"
            >
              Conoce Nuestros Programas
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
