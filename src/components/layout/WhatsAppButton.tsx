"use client";

import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/constants";

export default function WhatsAppButton() {
  return (
    <a
      href={siteConfig.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-whatsapp text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 group"
      aria-label="Contáctanos por WhatsApp"
    >
      <MessageCircle size={24} className="animate-pulse" />
      <span className="hidden sm:inline font-semibold text-sm">
        ¡Escríbenos!
      </span>
    </a>
  );
}
