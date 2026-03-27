"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube } from "lucide-react";
import { siteConfig } from "@/lib/constants";
import Logo from "./Logo";
import WaveSeparator from "../shared/WaveSeparator";

export default function Footer() {
  return (
    <footer className="bg-warm-gray text-white relative">
      <WaveSeparator color="#2D3436" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Logo className="h-10 w-10" />
              <span className="font-[var(--font-fredoka)] font-bold text-xl text-primary">
                Pequeños Exploradores
              </span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              {siteConfig.slogan}. Más de 15 años formando niños felices y preparados para el futuro.
            </p>
            <div className="flex gap-3">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-full hover:bg-primary/30 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-full hover:bg-primary/30 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-full hover:bg-primary/30 transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Column 2: Links */}
          <div>
            <h3 className="font-[var(--font-fredoka)] font-bold text-lg mb-4 text-primary">
              Links Rápidos
            </h3>
            <ul className="space-y-2">
              {[
                { label: "Inicio", href: "/" },
                { label: "Nosotros", href: "/nosotros" },
                { label: "Admisión", href: "/admision" },
                { label: "Galería", href: "/galeria" },
                { label: "Blog", href: "/blog" },
                { label: "Contacto", href: "/contacto" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Programs */}
          <div>
            <h3 className="font-[var(--font-fredoka)] font-bold text-lg mb-4 text-secondary">
              Programas
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/programas" className="text-white/70 hover:text-secondary transition-colors text-sm">
                  Sala Cuna (3m - 2 años)
                </Link>
              </li>
              <li>
                <Link href="/programas" className="text-white/70 hover:text-secondary transition-colors text-sm">
                  Nivel Medio (2 - 4 años)
                </Link>
              </li>
              <li>
                <Link href="/programas" className="text-white/70 hover:text-secondary transition-colors text-sm">
                  Transición (4 - 6 años)
                </Link>
              </li>
              <li>
                <Link href="/programas" className="text-white/70 hover:text-secondary transition-colors text-sm">
                  Talleres Extraprogramáticos
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="font-[var(--font-fredoka)] font-bold text-lg mb-4 text-mint">
              Contacto
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-white/70">
                <MapPin size={16} className="shrink-0 mt-0.5 text-mint" />
                {siteConfig.address}
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 text-sm text-white/70 hover:text-mint transition-colors"
                >
                  <Phone size={16} className="shrink-0 text-mint" />
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 text-sm text-white/70 hover:text-mint transition-colors"
                >
                  <Mail size={16} className="shrink-0 text-mint" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-white/70">
                <Clock size={16} className="shrink-0 text-mint" />
                {siteConfig.schedule}
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="font-[var(--font-fredoka)] font-bold text-lg mb-1">
                Suscríbete a nuestro newsletter
              </h4>
              <p className="text-white/60 text-sm">
                Recibe consejos, noticias y novedades del jardín.
              </p>
            </div>
            <form className="flex gap-2 w-full md:w-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Tu correo electrónico"
                className="px-4 py-2.5 rounded-[var(--radius-button)] bg-white/10 border border-white/20 text-white placeholder:text-white/40 text-sm flex-1 md:w-64 focus:outline-none focus:border-primary"
                aria-label="Email para newsletter"
              />
              <button
                type="submit"
                className="px-6 py-2.5 bg-primary text-warm-gray font-bold rounded-[var(--radius-button)] hover:bg-primary-dark transition-colors text-sm whitespace-nowrap"
              >
                Suscribirme
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>&copy; {new Date().getFullYear()} Jardín Infantil Pequeños Exploradores. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <Link href="/contacto" className="hover:text-white/80 transition-colors">
              Política de Privacidad
            </Link>
            <span className="text-white/20">|</span>
            <span>Reconocido por JUNJI</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
