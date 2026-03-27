"use client";

import { motion } from "framer-motion";
import { Heart, Eye, Star, BookOpen, Users, Shield, Award, CheckCircle } from "lucide-react";
import SectionTitle from "@/components/shared/SectionTitle";
import CTABanner from "@/components/shared/CTABanner";

const values = [
  { icon: Heart, title: "Amor", description: "Cada acción nace del cariño genuino por los niños y su bienestar.", color: "#FF6B6B" },
  { icon: Shield, title: "Seguridad", description: "Espacios protegidos donde los niños exploran con libertad y confianza.", color: "#7EC8E3" },
  { icon: Star, title: "Excelencia", description: "Nos superamos constantemente para entregar la mejor educación.", color: "#FFC857" },
  { icon: Users, title: "Comunidad", description: "Construimos lazos fuertes entre familias, equipo y niños.", color: "#4ECDC4" },
];

const methodology = [
  { step: "1", title: "Planificar", description: "Los niños eligen qué quieren hacer y cómo lo harán." },
  { step: "2", title: "Hacer", description: "Exploran, experimentan y construyen su aprendizaje activamente." },
  { step: "3", title: "Revisar", description: "Reflexionan sobre lo que hicieron y lo que aprendieron." },
];

const certifications = [
  "Reconocimiento JUNJI vigente",
  "Empadronamiento Ministerio de Educación",
  "Certificación en Normas de Seguridad",
  "Equipo con formación continua certificada",
  "Programa de alimentación supervisado por JUNAEB",
];

export default function NosotrosContent() {
  return (
    <div className="pt-24">
      {/* Hero section */}
      <section className="py-16 md:py-24 px-4 bg-secondary/5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-[var(--font-fredoka)] text-4xl md:text-5xl lg:text-6xl font-bold text-warm-gray mb-6">
              Nuestra <span className="text-primary">Historia</span>
            </h1>
            <p className="text-warm-gray-light text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
              Desde 2009, Pequeños Exploradores ha sido un segundo hogar para cientos de niños en La Serena.
              Nacimos del sueño de crear un espacio donde cada niño pudiera crecer feliz, seguro y preparado
              para el mundo que le espera.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="font-[var(--font-fredoka)] text-3xl md:text-4xl font-bold text-warm-gray mb-6">
                Más de 15 años sembrando <span className="text-mint">futuro</span>
              </h2>
              <div className="space-y-4 text-warm-gray-light leading-relaxed">
                <p>
                  Todo comenzó cuando María Paz González, nuestra fundadora y directora, decidió que La Serena
                  necesitaba un jardín infantil diferente: uno donde el juego fuera la principal herramienta
                  de aprendizaje y donde cada niño fuera tratado como el ser único e irrepetible que es.
                </p>
                <p>
                  Lo que empezó con una pequeña sala y 12 niños, hoy es un jardín reconocido por JUNJI que
                  atiende a más de 200 familias. Nuestro crecimiento ha sido orgánico, impulsado por la
                  confianza de los padres y el compromiso de un equipo extraordinario.
                </p>
                <p>
                  Hemos evolucionado con los tiempos, incorporando tecnología, inglés desde temprana edad
                  y talleres innovadores, pero nunca hemos perdido nuestra esencia: el cariño, la calidez
                  y la convicción de que los primeros años son los más importantes en la vida de una persona.
                </p>
              </div>
            </motion.div>

            {/* Video placeholder */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="aspect-video rounded-[var(--radius-card)] bg-primary/10 flex items-center justify-center"
            >
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-primary ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <p className="text-warm-gray-light font-semibold">Video del Jardín</p>
                <p className="text-warm-gray-light/60 text-sm">Próximamente</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24 px-4 bg-accent/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-[var(--radius-card)] p-8 shadow-sm"
            >
              <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-4">
                <Heart size={28} className="text-accent" />
              </div>
              <h3 className="font-[var(--font-fredoka)] text-2xl font-bold text-warm-gray mb-3">
                Nuestra Misión
              </h3>
              <p className="text-warm-gray-light leading-relaxed">
                Ofrecer una educación parvularia de excelencia en un ambiente cálido y seguro, donde cada
                niño desarrolle al máximo su potencial cognitivo, emocional, social y físico a través del
                juego y la exploración, preparándolo para una vida plena y feliz.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-[var(--radius-card)] p-8 shadow-sm"
            >
              <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mb-4">
                <Eye size={28} className="text-secondary" />
              </div>
              <h3 className="font-[var(--font-fredoka)] text-2xl font-bold text-warm-gray mb-3">
                Nuestra Visión
              </h3>
              <p className="text-warm-gray-light leading-relaxed">
                Ser el jardín infantil referente de la Región de Coquimbo, reconocido por la calidad de
                su propuesta educativa, la innovación en sus prácticas pedagógicas y el impacto positivo
                en el desarrollo integral de los niños y sus familias.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            title="Nuestros Valores"
            subtitle="Los pilares que guían cada decisión y acción en nuestro jardín."
            color="#FF6B6B"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="text-center p-6 bg-white rounded-[var(--radius-card)] shadow-sm hover:shadow-md transition-shadow"
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ backgroundColor: `${value.color}15` }}
                  >
                    <Icon size={28} style={{ color: value.color }} />
                  </div>
                  <h3 className="font-[var(--font-fredoka)] text-xl font-bold text-warm-gray mb-2">
                    {value.title}
                  </h3>
                  <p className="text-warm-gray-light text-sm">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="py-16 md:py-24 px-4 bg-mint/5">
        <div className="max-w-4xl mx-auto">
          <SectionTitle
            title="Metodología HighScope"
            subtitle="Aprender haciendo: los niños son protagonistas de su propio aprendizaje."
            color="#4ECDC4"
          />

          <div className="flex flex-col md:flex-row gap-6 mb-10">
            {methodology.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.15 }}
                className="flex-1 text-center p-8 bg-white rounded-[var(--radius-card)] shadow-sm relative"
              >
                <div className="w-12 h-12 rounded-full bg-mint text-white font-bold text-xl flex items-center justify-center mx-auto mb-4 font-[var(--font-fredoka)]">
                  {item.step}
                </div>
                <h3 className="font-[var(--font-fredoka)] text-xl font-bold text-warm-gray mb-2">
                  {item.title}
                </h3>
                <p className="text-warm-gray-light text-sm">{item.description}</p>
                {index < methodology.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 text-mint text-2xl">→</div>
                )}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[var(--radius-card)] p-8 shadow-sm"
          >
            <div className="flex items-start gap-4">
              <BookOpen size={32} className="text-mint shrink-0 mt-1" />
              <div>
                <h3 className="font-[var(--font-fredoka)] text-xl font-bold text-warm-gray mb-2">
                  ¿Qué es HighScope?
                </h3>
                <p className="text-warm-gray-light leading-relaxed">
                  HighScope es un enfoque educativo basado en la investigación que pone al niño en el centro
                  del proceso de aprendizaje. Los niños aprenden mejor cuando participan activamente en la
                  planificación de sus actividades, las ejecutan con apoyo del adulto y reflexionan sobre
                  lo que hicieron. Este ciclo de <strong>planificar-hacer-revisar</strong> desarrolla la
                  autonomía, el pensamiento crítico y la capacidad de resolver problemas desde la primera infancia.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <SectionTitle
            title="Certificaciones y Reconocimientos"
            subtitle="Cumplimos con los más altos estándares de calidad educativa."
            color="#FFC857"
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[var(--radius-card)] p-8 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-6">
              <Award size={32} className="text-junji" />
              <div>
                <h3 className="font-[var(--font-fredoka)] text-xl font-bold text-warm-gray">
                  Jardín Reconocido por JUNJI
                </h3>
                <p className="text-warm-gray-light text-sm">
                  Junta Nacional de Jardines Infantiles - Ministerio de Educación de Chile
                </p>
              </div>
            </div>
            <ul className="space-y-3">
              {certifications.map((cert) => (
                <li key={cert} className="flex items-center gap-3 text-warm-gray-light">
                  <CheckCircle size={18} className="text-mint shrink-0" />
                  {cert}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
