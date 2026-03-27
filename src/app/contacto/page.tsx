import type { Metadata } from "next";
import ContactoContent from "./ContactoContent";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contáctanos para más información sobre el Jardín Infantil Pequeños Exploradores en La Serena. Teléfono, email, dirección y formulario de contacto.",
};

export default function ContactoPage() {
  return <ContactoContent />;
}
