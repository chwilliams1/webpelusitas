import type { Metadata } from "next";
import ProgramasContent from "./ProgramasContent";

export const metadata: Metadata = {
  title: "Programas",
  description:
    "Conoce nuestros programas educativos: Sala Cuna, Nivel Medio y Transición. Metodología lúdica para niños de 0 a 6 años en La Serena.",
};

export default function ProgramasPage() {
  return <ProgramasContent />;
}
