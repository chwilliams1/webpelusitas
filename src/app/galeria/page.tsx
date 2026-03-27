import type { Metadata } from "next";
import GaleriaContent from "./GaleriaContent";

export const metadata: Metadata = {
  title: "Galería",
  description:
    "Galería de fotos del Jardín Infantil Pequeños Exploradores. Conoce nuestras instalaciones, actividades y eventos.",
};

export default function GaleriaPage() {
  return <GaleriaContent />;
}
