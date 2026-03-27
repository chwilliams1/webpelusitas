import type { Metadata } from "next";
import NosotrosContent from "./NosotrosContent";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conoce la historia, misión, visión y metodología de Jardín Infantil Pequeños Exploradores en La Serena. Más de 15 años de experiencia en educación parvularia.",
};

export default function NosotrosPage() {
  return <NosotrosContent />;
}
