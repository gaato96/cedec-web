import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, HeartPulse, Sparkles, HelpCircle } from 'lucide-react';

export default function TratamientosPage() {
  return (
    <div className="w-full">
      {/* Intro */}
      <section className="relative bg-primary-dark text-white pt-20 pb-24 text-center px-4 overflow-hidden">
        <Image src="/assets/facial-treatment.png" alt="Tratamiento Facial en CEDEC" fill className="object-cover object-center absolute inset-0 z-0 opacity-40 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-transparent to-transparent z-0"></div>
        <div className="max-w-3xl mx-auto relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Tratamientos Dermatológicos y Cosmiátricos</h1>
          <p className="text-lg text-primary-light leading-relaxed">
            Procedimientos médicos personalizados sin falsas promesas. Resultados basados en evidencia científica.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Área Clínica */}
            <div className="bg-primary-light/10 rounded-3xl p-8 md:p-10 border border-primary-light/30 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <HeartPulse size={150} />
              </div>
              <div className="relative z-10">
                <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-primary-light/50">
                  <HeartPulse className="text-primary-dark" size={28} />
                </div>
                <h2 className="text-3xl font-bold text-primary-dark mb-8">Dermatología Clínica Integral</h2>
                <ul className="space-y-6">
                  {[
                    { title: "Tratamiento Avanzado del Acné", desc: "Protocolos para todas las edades y grados de severidad." },
                    { title: "Control de Rosácea y Pieles Sensibles", desc: "Manejo médico de brotes y rojeces crónicas." },
                    { title: "Dermatoscopía Digital de Lunares", desc: "Mapeo y evaluación preventiva de lesiones pigmentadas." },
                    { title: "Dermatitis y Alergias Cutáneas", desc: "Diagnóstico preciso y plan terapéutico." }
                  ].map((item, i) => (
                    <li key={i} className="flex gap-4">
                      <CheckCircle2 className="text-secondary-slate shrink-0 mt-1" size={24} />
                      <div>
                        <h4 className="font-bold text-primary-dark text-lg">{item.title}</h4>
                        <p className="text-secondary-slate text-sm mt-1">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-10 pt-8 border-t border-primary-light/40">
                  <Link href="/turnos" className="inline-flex items-center gap-2 text-primary-dark font-bold hover:text-secondary-slate transition-colors">
                    Consultar a un Dermatólogo <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </div>

            {/* Área Cosmiatría */}
            <div className="bg-primary-light/10 rounded-3xl p-8 md:p-10 border border-primary-light/30 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Sparkles size={150} />
              </div>
              <div className="relative z-10">
                <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-primary-light/50">
                  <Sparkles className="text-primary-dark" size={28} />
                </div>
                <h2 className="text-3xl font-bold text-primary-dark mb-8">Estética y Cosmiatría Médica</h2>
                <ul className="space-y-6">
                  {[
                    { title: "Peeling Químico Renovador", desc: "Ácidos controlados para manchas y textura." },
                    { title: "Limpieza Facial Médica Profunda", desc: "Extracción segura sin dañar la barrera cutánea." },
                    { title: "Microdermoabrasión", desc: "Renovación celular mecánica de precisión." },
                    { title: "Protocolos de Hidratación y Luminosidad Cutánea", desc: "Restauración del balance hidrolipídico." }
                  ].map((item, i) => (
                    <li key={i} className="flex gap-4">
                      <CheckCircle2 className="text-secondary-slate shrink-0 mt-1" size={24} />
                      <div>
                        <h4 className="font-bold text-primary-dark text-lg">{item.title}</h4>
                        <p className="text-secondary-slate text-sm mt-1">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-10 pt-8 border-t border-primary-light/40">
                  <Link href="/turnos" className="inline-flex items-center gap-2 text-primary-dark font-bold hover:text-secondary-slate transition-colors">
                    Agendar Sesión <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flujo y Metodología */}
      <section className="py-20 bg-primary-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-16">Cómo iniciamos tu proceso</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-primary-light/20 -translate-y-1/2 z-0"></div>
            
            {[
              { step: 1, title: "Consulta", desc: "Diagnóstico inicial" },
              { step: 2, title: "Diseño", desc: "Plan de tratamiento personalizado" },
              { step: 3, title: "Sesiones", desc: "Intervenciones clínicas supervisadas" },
              { step: 4, title: "Seguimiento", desc: "Rutina domiciliaria adaptada" }
            ].map((item) => (
              <div key={item.step} className="relative z-10 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-primary-dark border-4 border-white text-white font-bold text-xl flex items-center justify-center mb-6">
                  {item.step}
                </div>
                <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                <p className="text-primary-light text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-10">
            <HelpCircle size={32} className="text-secondary-slate" />
            <h2 className="text-3xl font-bold text-primary-dark">Preguntas Frecuentes</h2>
          </div>
          
          <div className="space-y-6">
            {[
              { q: "¿Los tratamientos de cosmiatría duelen?", a: "La mayoría de nuestros procedimientos son indoloros y no invasivos. En los casos de peelings químicos más profundos, puede sentirse un leve hormigueo totalmente tolerable y temporal." },
              { q: "¿Cuánto tiempo de recuperación necesito?", a: "Depende del tratamiento. Las limpiezas y microdermoabrasiones no requieren reposo; los peelings pueden implicar de 2 a 5 días de descamación leve, tiempo durante el cual podrás continuar con tus actividades bajo protección solar estricta." },
              { q: "¿Atienden con obra social los tratamientos estéticos?", a: "Las obras sociales cubren, en general, las consultas de dermatología clínica. Los procedimientos de estética y cosmiatría son de carácter particular, pero ofrecemos opciones de pago y diagnóstico claro previo." }
            ].map((faq, i) => (
              <div key={i} className="bg-primary-light/5 p-6 rounded-2xl border border-primary-light/30">
                <h4 className="font-bold text-lg text-primary-dark mb-3">{faq.q}</h4>
                <p className="text-secondary-slate leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
