"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, Facebook, Instagram, Youtube } from "lucide-react";
import { siteConfig } from "@/lib/constants";
import SectionTitle from "@/components/shared/SectionTitle";

export default function ContactoContent() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-16 md:py-24 px-4 bg-secondary/5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-[var(--font-fredoka)] text-4xl md:text-5xl lg:text-6xl font-bold text-warm-gray mb-6">
              <span className="text-secondary">Contáctanos</span>
            </h1>
            <p className="text-warm-gray-light text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
              Estamos aquí para resolver todas tus dudas. No dudes en escribirnos o visitarnos.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact section */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <SectionTitle
                title="Envíanos un Mensaje"
                subtitle="Completa el formulario y te responderemos a la brevedad."
                centered={false}
              />

              <form className="bg-white rounded-[var(--radius-card)] p-8 shadow-sm space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-bold text-warm-gray mb-1">
                      Nombre
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      className="w-full px-4 py-2.5 rounded-[var(--radius-button)] border border-gray-200 text-sm focus:outline-none focus:border-primary bg-warm-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-lastname" className="block text-sm font-bold text-warm-gray mb-1">
                      Apellido
                    </label>
                    <input
                      id="contact-lastname"
                      type="text"
                      className="w-full px-4 py-2.5 rounded-[var(--radius-button)] border border-gray-200 text-sm focus:outline-none focus:border-primary bg-warm-white"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-bold text-warm-gray mb-1">
                    Correo electrónico
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    className="w-full px-4 py-2.5 rounded-[var(--radius-button)] border border-gray-200 text-sm focus:outline-none focus:border-primary bg-warm-white"
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-bold text-warm-gray mb-1">
                    Teléfono
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    className="w-full px-4 py-2.5 rounded-[var(--radius-button)] border border-gray-200 text-sm focus:outline-none focus:border-primary bg-warm-white"
                  />
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-sm font-bold text-warm-gray mb-1">
                    Asunto
                  </label>
                  <select
                    id="contact-subject"
                    className="w-full px-4 py-2.5 rounded-[var(--radius-button)] border border-gray-200 text-sm focus:outline-none focus:border-primary bg-warm-white"
                  >
                    <option value="">Selecciona un tema</option>
                    <option value="info">Información general</option>
                    <option value="admision">Admisión y matrícula</option>
                    <option value="visita">Agendar una visita</option>
                    <option value="programa">Consulta sobre programas</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-bold text-warm-gray mb-1">
                    Mensaje
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    className="w-full px-4 py-2.5 rounded-[var(--radius-button)] border border-gray-200 text-sm focus:outline-none focus:border-primary bg-warm-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-accent text-white font-bold rounded-[var(--radius-button)] hover:bg-accent-dark transition-colors text-base"
                >
                  <Send size={18} />
                  Enviar Mensaje
                </button>
              </form>
            </motion.div>

            {/* Info + Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              {/* Contact info */}
              <div className="bg-white rounded-[var(--radius-card)] p-8 shadow-sm">
                <h3 className="font-[var(--font-fredoka)] text-2xl font-bold text-warm-gray mb-6">
                  Información de Contacto
                </h3>
                <ul className="space-y-5">
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                      <MapPin size={20} className="text-accent" />
                    </div>
                    <div>
                      <p className="font-bold text-warm-gray text-sm">Dirección</p>
                      <p className="text-warm-gray-light text-sm">{siteConfig.address}</p>
                    </div>
                  </li>
                  <li>
                    <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="flex items-start gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                        <Phone size={20} className="text-secondary" />
                      </div>
                      <div>
                        <p className="font-bold text-warm-gray text-sm">Teléfono</p>
                        <p className="text-warm-gray-light text-sm group-hover:text-secondary transition-colors">
                          {siteConfig.phoneDisplay}
                        </p>
                      </div>
                    </a>
                  </li>
                  <li>
                    <a href={siteConfig.whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-whatsapp/10 flex items-center justify-center shrink-0">
                        <MessageCircle size={20} className="text-whatsapp" />
                      </div>
                      <div>
                        <p className="font-bold text-warm-gray text-sm">WhatsApp</p>
                        <p className="text-warm-gray-light text-sm group-hover:text-whatsapp transition-colors">
                          {siteConfig.whatsapp}
                        </p>
                      </div>
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${siteConfig.email}`} className="flex items-start gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <Mail size={20} className="text-primary" />
                      </div>
                      <div>
                        <p className="font-bold text-warm-gray text-sm">Email</p>
                        <p className="text-warm-gray-light text-sm group-hover:text-primary transition-colors">
                          {siteConfig.email}
                        </p>
                      </div>
                    </a>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-mint/10 flex items-center justify-center shrink-0">
                      <Clock size={20} className="text-mint" />
                    </div>
                    <div>
                      <p className="font-bold text-warm-gray text-sm">Horarios</p>
                      <p className="text-warm-gray-light text-sm">{siteConfig.schedule}</p>
                      <p className="text-warm-gray-light text-xs mt-1">Sábados y domingos: cerrado</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Social */}
              <div className="bg-white rounded-[var(--radius-card)] p-6 shadow-sm">
                <h3 className="font-[var(--font-fredoka)] text-lg font-bold text-warm-gray mb-4">
                  Síguenos en Redes Sociales
                </h3>
                <div className="flex gap-3">
                  <a
                    href={siteConfig.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-[#1877F2]/10 text-[#1877F2] rounded-xl hover:bg-[#1877F2]/20 transition-colors text-sm font-semibold"
                  >
                    <Facebook size={18} /> Facebook
                  </a>
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-[#E4405F]/10 text-[#E4405F] rounded-xl hover:bg-[#E4405F]/20 transition-colors text-sm font-semibold"
                  >
                    <Instagram size={18} /> Instagram
                  </a>
                  <a
                    href={siteConfig.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-[#FF0000]/10 text-[#FF0000] rounded-xl hover:bg-[#FF0000]/20 transition-colors text-sm font-semibold"
                  >
                    <Youtube size={18} /> YouTube
                  </a>
                </div>
              </div>

              {/* Map */}
              <div className="rounded-[var(--radius-card)] overflow-hidden shadow-sm h-72">
                <iframe
                  src={siteConfig.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación del jardín"
                  className="w-full h-full"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
