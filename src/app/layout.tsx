import type { Metadata } from "next";
import { Fredoka, Quicksand } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default:
      "Jardín Infantil Pequeños Exploradores | La Serena, Chile",
    template: "%s | Pequeños Exploradores",
  },
  description:
    "Jardín infantil en La Serena con más de 15 años de experiencia. Sala Cuna, Nivel Medio y Transición. Reconocido por JUNJI. Metodología lúdica e integral para niños de 0 a 6 años.",
  keywords: [
    "jardín infantil La Serena",
    "sala cuna La Serena",
    "educación parvularia",
    "jardín infantil JUNJI",
    "Pequeños Exploradores",
    "prekinder La Serena",
    "kinder La Serena",
  ],
  authors: [{ name: "Jardín Infantil Pequeños Exploradores" }],
  openGraph: {
    title: "Jardín Infantil Pequeños Exploradores | La Serena",
    description:
      "Donde cada día es una aventura de aprendizaje. Jardín infantil reconocido por JUNJI en La Serena.",
    url: "https://www.pequenosexploradores.cl",
    siteName: "Pequeños Exploradores",
    locale: "es_CL",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ChildCare",
              name: "Jardín Infantil Pequeños Exploradores",
              description:
                "Jardín infantil en La Serena con más de 15 años de experiencia. Reconocido por JUNJI.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Av. Francisco de Aguirre 350",
                addressLocality: "La Serena",
                addressRegion: "Región de Coquimbo",
                addressCountry: "CL",
              },
              telephone: "+56 51 2XX XXXX",
              email: "contacto@pequenosexploradores.cl",
              openingHours: "Mo-Fr 07:30-18:30",
              url: "https://www.pequenosexploradores.cl",
            }),
          }}
        />
      </head>
      <body
        className={`${fredoka.variable} ${quicksand.variable} antialiased`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
