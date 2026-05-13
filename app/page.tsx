"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Star, ExternalLink, Activity, ShieldAlert, Sun, ShieldCheck } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Sección 1: Hero Clinic */}
      <section className="relative w-full h-[90vh] min-h-[600px] flex items-center bg-primary-light/10 overflow-hidden">
        <Image src="/assets/hero-clinic.png" alt="Clínica Dermatológica CEDEC" fill className="object-cover object-center absolute inset-0 z-0 opacity-40 mix-blend-multiply" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/70 to-transparent z-0"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary-dark tracking-tight leading-tight mb-6">
              Tu piel en manos de <span className="text-secondary-slate">especialistas médicos.</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-dark/80 mb-10 max-w-xl leading-relaxed">
              En CEDEC combinamos dermatología clínica y cosmiatría médica para devolverle la salud y vitalidad a tu rostro y cuerpo. Sin intermediarios, con el aval de profesionales certificados en Tucumán.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/turnos"
                className="bg-primary-dark text-white px-8 py-4 rounded-2xl text-center font-semibold text-lg hover:bg-primary-dark/90 transition-all hover:scale-[1.02] duration-300 shadow-lg shadow-primary-dark/20 flex items-center justify-center gap-2"
              >
                Agendar Turno Online <ArrowRight size={20} />
              </Link>
              <Link 
                href="/tratamientos"
                className="bg-white text-primary-dark border-2 border-primary-light px-8 py-4 rounded-2xl text-center font-semibold text-lg hover:bg-primary-light/20 transition-all duration-300"
              >
                Ver Tratamientos
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sección 2: Los 3 Pilares del Cuidado Médico */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-secondary-slate tracking-widest uppercase mb-3">Conciencia del Paciente</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-primary-dark">3 cosas que tu dermatólogo nunca haría</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div whileHover={{ y: -10 }} transition={{ duration: 0.3 }} className="p-8 rounded-3xl border border-primary-light/50 bg-primary-light/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-light/20 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
              <ShieldAlert className="text-secondary-slate mb-6" size={40} />
              <h4 className="text-xl font-bold text-primary-dark mb-4">1. Dormir con maquillaje</h4>
              <p className="text-secondary-slate leading-relaxed">Obstruye los poros y acelera el envejecimiento cutáneo. La limpieza profunda es el primer paso de la salud.</p>
            </motion.div>
            
            <motion.div whileHover={{ y: -10 }} transition={{ duration: 0.3 }} className="p-8 rounded-3xl border border-primary-light/50 bg-primary-light/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-light/20 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
              <Sun className="text-secondary-slate mb-6" size={40} />
              <h4 className="text-xl font-bold text-primary-dark mb-4">2. No usar protector solar</h4>
              <p className="text-secondary-slate leading-relaxed">El daño UV es acumulativo. La protección diaria es innegociable, sin importar la estación del año.</p>
            </motion.div>
            
            <motion.div whileHover={{ y: -10 }} transition={{ duration: 0.3 }} className="p-8 rounded-3xl border border-primary-light/50 bg-primary-light/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-light/20 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
              <Activity className="text-secondary-slate mb-6" size={40} />
              <h4 className="text-xl font-bold text-primary-dark mb-4">3. Manipular lesiones</h4>
              <p className="text-secondary-slate leading-relaxed">Pellizcar o extraer imperfecciones en casa genera cicatrices e infecciones crónicas. Deja tu piel en manos de expertos.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sección 3: ¿Qué pasa en un control dermatológico? */}
      <section className="py-24 bg-primary-dark text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2">
              <div className="aspect-square md:aspect-video lg:aspect-square bg-primary-light/20 rounded-3xl border border-white/10 overflow-hidden relative shadow-2xl">
                 <Image src="/assets/mole-check.png" alt="Control de lunares CEDEC" fill className="object-cover" />
              </div>
            </div>
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">¿Hace cuánto no revisás tus lunares?</h2>
              <p className="text-lg text-primary-light mb-8 leading-relaxed">
                Un control dermatológico preventivo en CEDEC no solo resuelve problemas estéticos como el acné o la rosácea; es tu primera línea de defensa contra patologías mayores. Evaluamos cada lesión cutánea con tecnología médica de precisión para tu total tranquilidad.
              </p>
              <Link 
                href="/turnos"
                className="inline-flex items-center gap-2 bg-white text-primary-dark px-8 py-4 rounded-2xl font-bold hover:bg-primary-light transition-colors duration-300"
              >
                Programar Control Preventivo <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sección 4: Soluciones Clínicas Destacadas */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-dark">Especialidades diseñadas para vos</h2>
            <p className="text-secondary-slate mt-4">Abordaje integral con estándares médicos de excelencia.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {['Dermatología Clínica', 'Cosmiatría Médica', 'Tecnología Avanzada'].map((cat, i) => (
              <motion.div 
                key={cat}
                whileHover={{ scale: 1.02 }}
                className="bg-white border border-primary-light rounded-3xl p-8 hover:shadow-xl hover:shadow-primary-dark/5 transition-all duration-300"
              >
                <h3 className="text-2xl font-bold text-primary-dark mb-4">{cat}</h3>
                <p className="text-secondary-slate mb-6">
                  {i === 0 && "Diagnóstico y tratamiento de acné, rosácea, dermatitis y control de lunares."}
                  {i === 1 && "Protocolos de peeling, limpieza profunda y revitalización asistida por profesionales."}
                  {i === 2 && "Procedimientos mínimamente invasivos con altos estándares de seguridad biológica."}
                </p>
                <Link href="/tratamientos" className="text-primary-dark font-semibold inline-flex items-center gap-1 hover:text-secondary-slate transition-colors">
                  Saber más <ArrowRight size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sección 5: Testimonios Reales y Campaña de Valorización */}
      <section className="py-24 bg-primary-light/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="w-full lg:w-1/3">
              <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-6">Lo que dicen nuestros pacientes</h2>
              <p className="text-secondary-slate mb-8 leading-relaxed">
                ¿Fuiste atendido en CEDEC? Tu opinión ayuda a que más personas en Tucumán accedan a una atención médica de calidad. Dejanos tu reseña.
              </p>
              <a 
                href="https://search.google.com/local/writereview?placeid=ChIJo_W28X5U_ZQRt_B0-kZ0Z-A" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary-dark text-white px-6 py-3 rounded-xl font-medium hover:bg-primary-dark/90 transition-colors shadow-md"
              >
                <Star size={18} className="fill-yellow-400 text-yellow-400" /> Calificanos en Google
              </a>
            </div>
            
            <div className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { name: "Mariana R.", txt: "Excelente la atención de la Dra. Teresa. Me explicó detalladamente mi tratamiento para la rosácea y en semanas vi cambios increíbles. Súper profesionales." },
                { name: "Juan Pablo F.", txt: "El sistema automático de turnos es comodísimo. Fui al centro en Monteagudo 686 y me atendieron puntual. Altamente recomendable." }
              ].map((review, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-primary-light/30">
                  <div className="flex gap-1 mb-4">
                    {[1,2,3,4,5].map(star => <Star key={star} size={16} className="fill-yellow-400 text-yellow-400" />)}
                  </div>
                  <p className="text-primary-dark/80 italic mb-4">"{review.txt}"</p>
                  <p className="font-bold text-primary-dark text-sm">— {review.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
