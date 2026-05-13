import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: 'CEDEC | Centro de Dermatología y Cosmiatría Médica Tucumán',
  description: 'Atención dermatológica especializada en San Miguel de Tucumán. Diagnóstico clínico de acné, rosácea, control de lunares y tratamientos de cosmiatría médica dirigidos por la Dra. Teresa Brand de Cohen. Agendá tu turno online.',
  keywords: ['Dermatología Tucumán', 'Dermatólogo San Miguel de Tucumán', 'Cosmiatría Médica', 'CEDEC', 'Dra. Teresa Brand de Cohen', 'Tratamiento Acné Tucumán', 'Limpieza facial médica'],
  openGraph: {
    title: 'CEDEC | Centro de Dermatología y Cosmiatría Médica',
    description: 'Cuidá tu piel con especialistas médicos en Tucumán. Agendá tu turno de forma directa en nuestra plataforma web.',
    url: 'https://www.cedec-dermatologia.com.ar',
    siteName: 'CEDEC',
    locale: 'es_AR',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} antialiased font-sans`}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
