import type { Metadata } from "next";
import EquipoContent from "./EquipoContent";

export const metadata: Metadata = {
  title: "Nuestro Equipo",
  description:
    "Conoce al equipo de profesionales de Pequeños Exploradores. Educadoras, técnicos y especialistas comprometidos con la educación de tu hijo.",
};

export default function EquipoPage() {
  return <EquipoContent />;
}
