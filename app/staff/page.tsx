import React from 'react';
import Image from 'next/image';
import StaffFilters from '@/components/staff-filters';
import Link from 'next/link';
import { ArrowRight, Award, Stethoscope, ShieldCheck } from 'lucide-react';

export default function StaffPage() {
  return (
    <div className="w-full">
      {/* Header Authority */}
      <section className="bg-primary-dark text-white pt-20 pb-24 text-center px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Cuerpo Médico de CEDEC</h1>
          <p className="text-lg text-primary-light leading-relaxed">
            Conocé a los profesionales certificados dedicados al cuidado, diagnóstico y tratamiento integral de tu piel bajo estrictos estándares científicos.
          </p>
        </div>
      </section>

      {/* Perfil Destacado */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-center bg-primary-light/5 rounded-3xl p-8 md:p-12 border border-primary-light/30">
            <div className="w-full lg:w-1/3 aspect-[4/5] bg-primary-light/20 rounded-2xl overflow-hidden flex items-center justify-center relative">
              <Image src="/assets/doctor-teresa.png" alt="Dra. Teresa Brand de Cohen" fill className="object-cover" />
            </div>
            <div className="w-full lg:w-2/3">
              <span className="inline-block bg-primary-dark text-white text-xs px-3 py-1 rounded-full font-semibold tracking-wide uppercase mb-4">
                Directora Médica
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-2">Dra. Teresa Brand de Cohen</h2>
              <p className="text-secondary-slate font-medium text-lg mb-6 flex items-center gap-2">
                <Award size={20} className="text-primary-dark" /> Especialista en Dermatología Clínica y Estética
              </p>
              <div className="prose prose-lg text-primary-dark/80 mb-8 max-w-none">
                <p>
                  Con una trayectoria consolidada en la provincia de Tucumán, la Dra. Teresa Brand de Cohen lidera CEDEC bajo la premisa de que cada piel requiere un abordaje médico personalizado. 
                </p>
                <p>
                  Especializada en la prevención de lesiones cutáneas, manejo de patologías crónicas como la rosácea y aplicación de tratamientos estéticos seguros. Su enfoque integra el conocimiento científico actualizado con una atención humana y dedicada.
                </p>
              </div>
              
              {/* Certificaciones (Simplificado) */}
              <div className="flex flex-wrap gap-4 items-center">
                <div className="bg-white px-4 py-2 rounded-xl border border-primary-light text-xs font-bold text-secondary-slate flex items-center gap-2">
                  <ShieldCheck size={16} /> M.P. 4521
                </div>
                <div className="bg-white px-4 py-2 rounded-xl border border-primary-light text-xs font-bold text-secondary-slate flex items-center gap-2">
                   Certificación Universitaria
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filtros de Staff */}
      <section className="py-20 bg-primary-light/10">
        <div className="text-center max-w-3xl mx-auto mb-10 px-4">
          <h2 className="text-3xl font-bold text-primary-dark mb-4">Equipo Interdisciplinario</h2>
          <p className="text-secondary-slate">Seleccioná a tu especialista de acuerdo a tus necesidades clínicas o estéticas.</p>
        </div>
        <StaffFilters />
      </section>

      {/* CTA Agenda Directa */}
      <section className="py-24 bg-primary-dark text-white text-center px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">¿Querés atenderte con un especialista en particular?</h2>
          <p className="text-lg text-primary-light mb-10">
            Seleccioná tu profesional de preferencia y reservá tu turno en línea en menos de dos minutos.
          </p>
          <Link 
            href="/turnos"
            className="inline-flex items-center gap-2 bg-white text-primary-dark px-8 py-4 rounded-2xl font-bold hover:bg-primary-light transition-colors duration-300"
          >
            Ir al Selector de Turnos <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
