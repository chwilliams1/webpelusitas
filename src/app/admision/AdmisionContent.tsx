"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, ChevronDown, Send, Star } from "lucide-react";
import { admissionSteps, pricingPlans, faqs } from "@/lib/constants";
import SectionTitle from "@/components/shared/SectionTitle";

export default function AdmisionContent() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-16 md:py-24 px-4 bg-primary/5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-[var(--font-fredoka)] text-4xl md:text-5xl lg:text-6xl font-bold text-warm-gray mb-6">
              <span className="text-primary">Admisión</span> y Matrícula
            </h1>
            <p className="text-warm-gray-light text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
              Únete a la familia de Pequeños Exploradores. El proceso es sencillo y estamos aquí para
              acompañarte en cada paso.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Admission Steps */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <SectionTitle
            title="Proceso de Admisión"
            subtitle="Cinco pasos simples para que tu hijo sea parte de nuestra familia."
            color="#7EC8E3"
          />

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-secondary/20 hidden md:block" />

            <div className="space-y-8">
              {admissionSteps.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`flex items-start gap-6 md:gap-10 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                    <div className="bg-white rounded-[var(--radius-card)] p-6 shadow-sm">
                      <h3 className="font-[var(--font-fredoka)] text-xl font-bold text-warm-gray mb-2">
                        {step.title}
                      </h3>
                      <p className="text-warm-gray-light text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Step number */}
                  <div className="w-12 h-12 rounded-full bg-secondary text-white font-bold text-lg flex items-center justify-center shrink-0 z-10 font-[var(--font-fredoka)]">
                    {step.step}
                  </div>

                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 md:py-24 px-4 bg-secondary/5">
        <div className="max-w-6xl mx-auto">
          <SectionTitle
            title="Valores y Planes"
            subtitle="Planes flexibles adaptados a las necesidades de tu familia."
            color="#FFC857"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`bg-white rounded-[var(--radius-card)] p-8 shadow-sm relative ${
                  plan.highlighted
                    ? "border-2 border-primary shadow-lg scale-105"
                    : "border border-gray-100"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-warm-gray text-xs font-bold px-4 py-1 rounded-full flex items-center gap-1">
                    <Star size={12} />
                    Más Popular
                  </div>
                )}

                <h3 className="font-[var(--font-fredoka)] text-xl font-bold text-warm-gray mb-1">
                  {plan.name}
                </h3>
                <p className="text-warm-gray-light text-sm mb-4">{plan.schedule}</p>

                <div className="mb-6">
                  <span className="font-[var(--font-fredoka)] text-3xl font-bold text-primary">
                    {plan.price}
                  </span>
                  <span className="text-warm-gray-light text-sm"> /mes</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-warm-gray-light">
                      <CheckCircle size={16} className="text-mint shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 rounded-[var(--radius-button)] font-bold transition-all duration-200 ${
                    plan.highlighted
                      ? "bg-accent text-white hover:bg-accent-dark"
                      : "bg-warm-white text-warm-gray border border-gray-200 hover:bg-primary/10"
                  }`}
                >
                  Consultar
                </button>
              </motion.div>
            ))}
          </div>

          <p className="text-center text-warm-gray-light text-sm mt-6">
            * Valores referenciales 2025. Matrícula anual: $50.000. Consulta por descuentos para hermanos.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-3xl mx-auto">
          <SectionTitle
            title="Preguntas Frecuentes"
            subtitle="Resolvemos tus dudas más comunes."
            color="#FF6B6B"
          />

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-white rounded-[var(--radius-card)] shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-warm-white transition-colors"
                  aria-expanded={openFaq === index}
                >
                  <span className="font-bold text-warm-gray text-sm pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`text-warm-gray-light shrink-0 transition-transform duration-200 ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className="px-5 pb-5"
                  >
                    <p className="text-warm-gray-light text-sm leading-relaxed border-t border-gray-100 pt-4">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section className="py-16 md:py-24 px-4 bg-accent/5">
        <div className="max-w-2xl mx-auto">
          <SectionTitle
            title="Agenda tu Visita"
            subtitle="Completa el formulario y te contactaremos a la brevedad."
            color="#FF6B6B"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[var(--radius-card)] p-8 shadow-sm"
          >
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-warm-gray mb-1">
                  Nombre del apoderado
                </label>
                <input
                  id="name"
                  type="text"
                  className="w-full px-4 py-2.5 rounded-[var(--radius-button)] border border-gray-200 text-sm focus:outline-none focus:border-primary bg-warm-white"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-bold text-warm-gray mb-1">
                  Correo electrónico
                </label>
                <input
                  id="email"
                  type="email"
                  className="w-full px-4 py-2.5 rounded-[var(--radius-button)] border border-gray-200 text-sm focus:outline-none focus:border-primary bg-warm-white"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-bold text-warm-gray mb-1">
                  Teléfono
                </label>
                <input
                  id="phone"
                  type="tel"
                  className="w-full px-4 py-2.5 rounded-[var(--radius-button)] border border-gray-200 text-sm focus:outline-none focus:border-primary bg-warm-white"
                />
              </div>
              <div>
                <label htmlFor="childAge" className="block text-sm font-bold text-warm-gray mb-1">
                  Edad del niño/a
                </label>
                <select
                  id="childAge"
                  className="w-full px-4 py-2.5 rounded-[var(--radius-button)] border border-gray-200 text-sm focus:outline-none focus:border-primary bg-warm-white"
                >
                  <option value="">Selecciona</option>
                  <option value="0-1">0 a 1 año</option>
                  <option value="1-2">1 a 2 años</option>
                  <option value="2-3">2 a 3 años</option>
                  <option value="3-4">3 a 4 años</option>
                  <option value="4-5">4 a 5 años</option>
                  <option value="5-6">5 a 6 años</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-bold text-warm-gray mb-1">
                  Mensaje (opcional)
                </label>
                <textarea
                  id="message"
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-[var(--radius-button)] border border-gray-200 text-sm focus:outline-none focus:border-primary bg-warm-white resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-accent text-white font-bold rounded-[var(--radius-button)] hover:bg-accent-dark transition-colors"
              >
                <Send size={18} />
                Solicitar Visita
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
