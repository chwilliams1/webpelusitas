"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/constants";
import { cn } from "@/lib/utils";
import Logo from "./Logo";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-sm shadow-md py-2"
          : "bg-transparent py-4"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Logo className={cn("transition-all duration-300", scrolled ? "h-10 w-10" : "h-12 w-12")} />
            <div className="hidden sm:block">
              <span className="font-[var(--font-fredoka)] font-bold text-warm-gray text-lg leading-tight block">
                Pequeños
              </span>
              <span className="font-[var(--font-fredoka)] font-bold text-primary text-lg leading-tight block -mt-1">
                Exploradores
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-2 rounded-[var(--radius-button)] text-sm font-semibold transition-all duration-200",
                  pathname === link.href
                    ? "bg-primary/20 text-warm-gray"
                    : "text-warm-gray-light hover:bg-primary/10 hover:text-warm-gray"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/admision"
              className="ml-2 px-5 py-2.5 bg-accent text-white font-bold rounded-[var(--radius-button)] hover:bg-accent-dark transition-all duration-200 hover:scale-105 text-sm"
            >
              Agenda una Visita
            </Link>
          </nav>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-[var(--radius-button)] hover:bg-primary/10 transition-colors"
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "lg:hidden fixed inset-0 top-0 bg-primary z-40 transition-transform duration-300 ease-in-out flex flex-col",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between p-4">
          <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
            <Logo className="h-10 w-10" />
            <span className="font-[var(--font-fredoka)] font-bold text-warm-gray text-xl">
              Pequeños Exploradores
            </span>
          </Link>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-[var(--radius-button)] hover:bg-white/20 transition-colors"
            aria-label="Cerrar menú"
          >
            <X size={28} className="text-warm-gray" />
          </button>
        </div>

        <nav className="flex flex-col items-center justify-center flex-1 gap-2 px-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={cn(
                "w-full text-center py-3 px-6 rounded-[var(--radius-button)] text-lg font-bold transition-all duration-200",
                pathname === link.href
                  ? "bg-white/30 text-warm-gray"
                  : "text-warm-gray hover:bg-white/20"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/admision"
            onClick={() => setIsOpen(false)}
            className="w-full text-center mt-4 py-3 px-6 bg-accent text-white font-bold rounded-[var(--radius-button)] hover:bg-accent-dark transition-all duration-200 text-lg"
          >
            Agenda una Visita
          </Link>
        </nav>
      </div>
    </header>
  );
}
