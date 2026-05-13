"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronRight, ChevronLeft, Calendar as CalendarIcon, Clock, User, CheckCircle, Smartphone } from 'lucide-react';

type Step = 'especialidad' | 'profesional' | 'fecha' | 'datos' | 'exito';

export default function BookingEngine() {
  const [step, setStep] = useState<Step>('especialidad');
  const [formData, setFormData] = useState({
    especialidad: '',
    profesional: '',
    fecha: undefined as Date | undefined,
    hora: '',
    nombre: '',
    apellido: '',
    dni: '',
    telefono: '',
    cobertura: ''
  });

  const horasDisponibles = ['09:00', '09:30', '10:00', '10:30', '11:00', '16:00', '16:30', '17:00', '17:30', '18:00'];

  const handleNext = (nextStep: Step) => setStep(nextStep);
  const handleBack = (prevStep: Step) => setStep(prevStep);

  const enviarWhatsAppConfirmacion = () => {
    const mensaje = `Hola CEDEC. Solicito confirmar el siguiente turno médico online:%0A%0A` +
      `*Paciente:* ${formData.nombre} ${formData.apellido}%0A` +
      `*DNI:* ${formData.dni}%0A` +
      `*Especialidad:* ${formData.especialidad}%0A` +
      `*Profesional:* ${formData.profesional}%0A` +
      `*Fecha:* ${formData.fecha?.toLocaleDateString('es-AR')}%0A` +
      `*Hora:* ${formData.hora} hs%0A` +
      `*Cobertura:* ${formData.cobertura || 'Particular'}`;
    
    window.open(`https://wa.me/543813946229?text=${mensaje}`, '_blank');
  };

  return (
    <div className="w-full max-w-2xl mx-auto min-h-[500px]">
      <AnimatePresence mode="wait">
        {step === 'especialidad' && (
          <motion.div
            key="especialidad"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <Card className="border-primary-light/50 shadow-md rounded-3xl">
              <CardHeader>
                <CardTitle className="text-primary-dark text-xl font-semibold">Paso 1: Seleccioná el tipo de consulta</CardTitle>
                <CardDescription>Elegí el área de atención que se adecúe a tu necesidad.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Button 
                  variant="outline" 
                  className={`h-28 text-md flex flex-col gap-2 rounded-2xl border-2 transition-all ${formData.especialidad === 'Dermatología Clínica' ? 'border-secondary-slate bg-primary-light/10 text-primary-dark font-medium' : 'border-primary-light/40'}`}
                  onClick={() => {
                    setFormData({...formData, especialidad: 'Dermatología Clínica'});
                    handleNext('profesional');
                  }}
                >
                  <span className="text-lg font-bold text-primary-dark">Dermatología Clínica</span>
                  <span className="text-xs text-secondary-slate font-normal text-center">Acné, rosácea, control de lunares y patologías.</span>
                </Button>
                <Button 
                  variant="outline" 
                  className={`h-28 text-md flex flex-col gap-2 rounded-2xl border-2 transition-all ${formData.especialidad === 'Cosmiatría Médica' ? 'border-secondary-slate bg-primary-light/10 text-primary-dark font-medium' : 'border-primary-light/40'}`}
                  onClick={() => {
                    setFormData({...formData, especialidad: 'Cosmiatría Médica'});
                    handleNext('profesional');
                  }}
                >
                  <span className="text-lg font-bold text-primary-dark">Cosmiatría Médica</span>
                  <span className="text-xs text-secondary-slate font-normal text-center">Peeling, limpiezas profundas y estética guiada.</span>
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {step === 'profesional' && (
          <motion.div
            key="profesional"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <Card className="border-primary-light/50 shadow-md rounded-3xl">
              <CardHeader>
                <CardTitle className="text-primary-dark text-xl font-semibold">Paso 2: Seleccioná al profesional</CardTitle>
                <CardDescription>Elegí el especialista para tu consulta médica.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 gap-4">
                {formData.especialidad === 'Dermatología Clínica' ? (
                  <Button 
                    variant="outline"
                    className="h-20 justify-start px-6 gap-4 rounded-xl border-primary-light text-primary-dark hover:bg-primary-light/10"
                    onClick={() => {
                      setFormData({...formData, profesional: 'Dra. Teresa Brand de Cohen'});
                      handleNext('fecha');
                    }}
                  >
                    <div className="bg-primary-dark text-white p-2 rounded-full"><User size={20}/></div>
                    <div className="text-left">
                      <p className="font-bold">Dra. Teresa Brand de Cohen</p>
                      <p className="text-xs text-secondary-slate">Especialista Universitaria — M.P. 4521</p>
                    </div>
                  </Button>
                ) : (
                  <Button 
                    variant="outline"
                    className="h-20 justify-start px-6 gap-4 rounded-xl border-primary-light text-primary-dark hover:bg-primary-light/10"
                    onClick={() => {
                      setFormData({...formData, profesional: 'Dra. Amalia Solórzano'});
                      handleNext('fecha');
                    }}
                  >
                    <div className="bg-secondary-slate text-white p-2 rounded-full"><User size={20}/></div>
                    <div className="text-left">
                      <p className="font-bold">Dra. Amalia Solórzano</p>
                      <p className="text-xs text-secondary-slate">Cosmiatría Médica Asistida — M.P. 7812</p>
                    </div>
                  </Button>
                )}
              </CardContent>
              <CardFooter>
                <Button variant="ghost" onClick={() => handleBack('especialidad')} className="text-secondary-slate gap-2">
                  <ChevronLeft size={16}/> Volver
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        )}

        {step === 'fecha' && (
          <motion.div
            key="fecha"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <Card className="border-primary-light/50 shadow-md rounded-3xl">
              <CardHeader>
                <CardTitle className="text-primary-dark text-xl font-semibold">Paso 3: Fecha y Horario</CardTitle>
                <CardDescription>Agendá el bloque disponible en el consultorio de Monteagudo 686.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col md:flex-row gap-6 justify-center items-start">
                <div className="border border-primary-light/60 p-2 rounded-2xl bg-white mx-auto">
                  <Calendar
                    mode="single"
                    selected={formData.fecha}
                    onSelect={(date) => setFormData({...formData, fecha: date})}
                    className="rounded-md"
                    disabled={(date) => date.getDay() === 0 || date.getDay() === 6 || date < new Date()}
                  />
                </div>
                <div className="w-full md:w-1/2">
                  <p className="text-sm font-medium text-primary-dark mb-3 flex items-center gap-2">
                    <Clock size={16} className="text-secondary-slate" /> Horarios disponibles para el día elegido:
                  </p>
                  {formData.fecha ? (
                    <div className="grid grid-cols-2 gap-2">
                      {horasDisponibles.map((hora) => (
                        <Button
                          key={hora}
                          variant={formData.hora === hora ? 'default' : 'outline'}
                          className={`rounded-lg text-xs ${formData.hora === hora ? 'bg-primary-dark text-white' : 'border-primary-light text-primary-dark hover:bg-primary-light/10'}`}
                          onClick={() => setFormData({...formData, hora})}
                        >
                          {hora} hs
                        </Button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-secondary-slate italic">Por favor, seleccioná un día del calendario para visualizar las horas médicas libres.</p>
                  )}
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="ghost" onClick={() => handleBack('profesional')} className="text-secondary-slate gap-2">
                  <ChevronLeft size={16}/> Volver
                </Button>
                <Button 
                  disabled={!formData.fecha || !formData.hora} 
                  onClick={() => handleNext('datos')}
                  className="bg-primary-dark text-white hover:bg-primary-dark/90 gap-2 rounded-xl"
                >
                  Continuar <ChevronRight size={16}/>
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        )}

        {step === 'datos' && (
          <motion.div
            key="datos"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <Card className="border-primary-light/50 shadow-md rounded-3xl">
              <CardHeader>
                <CardTitle className="text-primary-dark text-xl font-semibold">Paso 4: Datos del Paciente</CardTitle>
                <CardDescription>Completá tu ficha de ingreso clínico presencial.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-primary-dark">Nombre *</label>
                  <input 
                    type="text" 
                    required
                    className="border border-primary-light rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-secondary-slate"
                    value={formData.nombre}
                    onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-primary-dark">Apellido *</label>
                  <input 
                    type="text" 
                    required
                    className="border border-primary-light rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-secondary-slate"
                    value={formData.apellido}
                    onChange={(e) => setFormData({...formData, apellido: e.target.value})}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-primary-dark">DNI *</label>
                  <input 
                    type="text" 
                    required
                    className="border border-primary-light rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-secondary-slate"
                    value={formData.dni}
                    onChange={(e) => setFormData({...formData, dni: e.target.value})}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-primary-dark">Celular de Contacto (WhatsApp) *</label>
                  <input 
                    type="tel" 
                    required
                    placeholder="Ej: 3815551234"
                    className="border border-primary-light rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-secondary-slate"
                    value={formData.telefono}
                    onChange={(e) => setFormData({...formData, telefono: e.target.value})}
                  />
                </div>
                <div className="flex flex-col gap-1 sm:col-span-2">
                  <label className="text-xs font-bold text-primary-dark">Obra Social / Cobertura Médica</label>
                  <input 
                    type="text" 
                    placeholder="Escribí tu obra social o 'Particular'"
                    className="border border-primary-light rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-secondary-slate"
                    value={formData.cobertura}
                    onChange={(e) => setFormData({...formData, cobertura: e.target.value})}
                  />
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="ghost" onClick={() => handleBack('fecha')} className="text-secondary-slate gap-2">
                  <ChevronLeft size={16}/> Volver
                </Button>
                <Button 
                  disabled={!formData.nombre || !formData.apellido || !formData.dni || !formData.telefono} 
                  onClick={() => handleNext('exito')}
                  className="bg-primary-dark text-white hover:bg-primary-dark/90 gap-2 rounded-xl"
                >
                  Confirmar Reserva <CheckCircle size={16}/>
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        )}

        {step === 'exito' && (
          <motion.div
            key="exito"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <Card className="border-emerald-200 bg-emerald-50/20 shadow-md rounded-3xl text-center p-6">
              <CardHeader className="flex flex-col items-center justify-center gap-2">
                <div className="bg-emerald-500 text-white p-4 rounded-full inline-block">
                  <CheckCircle size={36} />
                </div>
                <CardTitle className="text-emerald-900 text-2xl font-bold">¡Turno Reservado con Éxito!</CardTitle>
                <CardDescription className="text-emerald-700 font-medium">El consultorio médico ha guardado tu lugar.</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-primary-dark max-w-md mx-auto bg-white p-4 rounded-xl border border-primary-light/40 shadow-sm flex flex-col gap-2">
                <p><strong>Paciente:</strong> {formData.nombre} {formData.apellido}</p>
                <p><strong>Especialista:</strong> {formData.profesional}</p>
                <p><strong>Día:</strong> {formData.fecha?.toLocaleDateString('es-AR')}</p>
                <p><strong>Horario asignado:</strong> {formData.hora} hs</p>
                <p className="text-xs text-secondary-slate mt-2 border-t pt-2">Dirección: Monteagudo 686, San Miguel de Tucumán.</p>
              </CardContent>
              <CardFooter className="flex flex-col gap-3 justify-center items-center mt-6">
                <Button 
                  onClick={enviarWhatsAppConfirmacion}
                  className="bg-[#25D366] hover:bg-[#20BA5A] text-white font-semibold gap-2 px-6 py-5 rounded-xl w-full sm:w-auto shadow-sm"
                >
                  <Smartphone size={18} /> Duplicar comprobante en WhatsApp
                </Button>
                <Button 
                  variant="link" 
                  className="text-secondary-slate text-xs"
                  onClick={() => {
                    setFormData({
                      especialidad: '', profesional: '', fecha: undefined, hora: '',
                      nombre: '', apellido: '', dni: '', telefono: '', cobertura: ''
                    });
                    handleNext('especialidad');
                  }}
                >
                  Reservar un nuevo turno médico
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
