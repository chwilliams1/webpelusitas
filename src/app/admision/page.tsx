import type { Metadata } from "next";
import AdmisionContent from "./AdmisionContent";

export const metadata: Metadata = {
  title: "Admisión",
  description:
    "Proceso de admisión, valores y planes de pago del Jardín Infantil Pequeños Exploradores en La Serena. Agenda tu visita hoy.",
};

export default function AdmisionPage() {
  return <AdmisionContent />;
}
