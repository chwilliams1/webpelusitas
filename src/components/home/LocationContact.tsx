"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { siteConfig } from "@/lib/constants";
import SectionTitle from "../shared/SectionTitle";

export default function LocationContact() {
  return (
    <section className="py-16 md:py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Ubicación y Contacto"
          subtitle="Te esperamos para que conozcas nuestro jardín en persona."
          color="#FFC857"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-[var(--radius-card)] overflow-hidden shadow-md h-80 lg:h-full min-h-[320px] bg-secondary/10 flex items-center justify-center"
          >
            <iframe
              src={siteConfig.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Jardín Infantil Pequeños Exploradores"
              className="w-full h-full"
            />
          </motion.div>

          {/* Contact info + Mini form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {/* Contact details */}
            <div className="bg-white rounded-[var(--radius-card)] p-6 shadow-sm mb-6">
              <h3 className="font-[var(--font-fredoka)] text-xl font-bold text-warm-gray mb-4">
                Datos de Contacto
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <MapPin size={20} className="shrink-0 text-accent mt-0.5" />
                  <span className="text-warm-gray-light text-sm">{siteConfig.address}</span>
                </li>
                <li>
                  <a
                    href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                    className="flex items-center gap-3 text-warm-gray-light text-sm hover:text-accent transition-colors"
                  >
                    <Phone size={20} className="shrink-0 text-accent" />
                    {siteConfig.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center gap-3 text-warm-gray-light text-sm hover:text-accent transition-colors"
                  >
                    <Mail size={20} className="shrink-0 text-accent" />
                    {siteConfig.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Clock size={20} className="shrink-0 text-accent" />
                  <span className="text-warm-gray-light text-sm">{siteConfig.schedule}</span>
                </li>
              </ul>
            </div>

            {/* Mini contact form */}
            <div className="bg-white rounded-[var(--radius-card)] p-6 shadow-sm">
              <h3 className="font-[var(--font-fredoka)] text-xl font-bold text-warm-gray mb-4">
                Escríbenos
              </h3>
              <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="text"
                  placeholder="Tu nombre"
                  className="w-full px-4 py-2.5 rounded-[var(--radius-button)] border border-gray-200 text-sm focus:outline-none focus:border-primary bg-warm-white"
                  aria-label="Nombre"
                />
                <input
                  type="email"
                  placeholder="Tu correo electrónico"
                  className="w-full px-4 py-2.5 rounded-[var(--radius-button)] border border-gray-200 text-sm focus:outline-none focus:border-primary bg-warm-white"
                  aria-label="Email"
                />
                <input
                  type="tel"
                  placeholder="Tu teléfono"
                  className="w-full px-4 py-2.5 rounded-[var(--radius-button)] border border-gray-200 text-sm focus:outline-none focus:border-primary bg-warm-white"
                  aria-label="Teléfono"
                />
                <textarea
                  placeholder="Tu mensaje"
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-[var(--radius-button)] border border-gray-200 text-sm focus:outline-none focus:border-primary bg-warm-white resize-none"
                  aria-label="Mensaje"
                />
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-accent text-white font-bold rounded-[var(--radius-button)] hover:bg-accent-dark transition-colors"
                >
                  <Send size={18} />
                  Enviar Mensaje
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
