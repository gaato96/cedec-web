"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, ShieldCheck } from 'lucide-react';

interface Medico {
  id: string;
  nombre: string;
  especialidad: string;
  matricula: string;
  disponibilidad: string[];
}

const staffMock: Medico[] = [
  {
    id: "m1",
    nombre: "Dra. Teresa Brand de Cohen",
    especialidad: "Dermatología Clínica",
    matricula: "M.P. 4521",
    disponibilidad: ["Lunes", "Miércoles", "Viernes"]
  },
  {
    id: "m2",
    nombre: "Dra. Amalia Solórzano",
    especialidad: "Cosmiatría Médica",
    matricula: "M.P. 7812",
    disponibilidad: ["Martes", "Jueves"]
  }
];

export default function StaffFilters() {
  const [filter, setFilter] = useState<'Todos' | 'Dermatología Clínica' | 'Cosmiatría Médica'>('Todos');

  const filteredStaff = staffMock.filter(medico => 
    filter === 'Todos' ? true : medico.especialidad === filter
  );

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8">
      {/* Botonera Interactiva de Filtros */}
      <div className="flex flex-wrap gap-2 justify-center mb-10 border-b border-primary-light/40 pb-4">
        {(['Todos', 'Dermatología Clínica', 'Cosmiatría Médica'] as const).map((tipo) => (
          <button
            key={tipo}
            onClick={() => setFilter(tipo)}
            className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-colors focus:outline-none ${filter === tipo ? 'text-white' : 'text-primary-dark hover:bg-primary-light/30'}`}
          >
            {filter === tipo && (
              <motion.span
                layoutId="active-pill"
                className="absolute inset-0 bg-primary-dark rounded-full -z-10"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            {tipo}
          </button>
        ))}
      </div>

      {/* Grid de Tarjetas Animadas */}
      <motion.div 
        layout 
        className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch"
      >
        <AnimatePresence mode="popLayout">
          {filteredStaff.map((medico) => (
            <motion.div
              layout
              key={medico.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              className="bg-white border border-primary-light/50 p-6 rounded-3xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-primary-light/30 p-4 rounded-2xl text-primary-dark">
                    <User size={28} />
                  </div>
                  <span className="bg-secondary-slate/10 text-secondary-slate text-xs px-3 py-1 rounded-full font-semibold flex items-center gap-1">
                    <ShieldCheck size={12} /> {medico.especialidad}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-primary-dark mb-1">{medico.nombre}</h3>
                <p className="text-xs font-semibold text-secondary-slate mb-4">Matrícula Profesional: {medico.matricula}</p>
                <div className="border-t border-primary-light/40 pt-3 mt-3">
                  <p className="text-xs font-bold text-primary-dark mb-1.5">Días de atención en Monteagudo 686:</p>
                  <div className="flex gap-1.5 flex-wrap">
                    {medico.disponibilidad.map((dia) => (
                      <span key={dia} className="bg-primary-light/20 text-primary-dark text-[11px] px-2.5 py-1 rounded-md">
                        {dia}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <a 
                  href="/turnos" 
                  className="block w-full text-center bg-primary-dark text-white font-medium text-sm py-2.5 rounded-xl hover:bg-primary-dark/90 transition-colors"
                >
                  Solicitar Turno Médico
                </a>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
