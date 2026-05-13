import React from 'react';
import BookingEngine from '@/components/booking-engine';
import { MessageCircle, MapPin, Info } from 'lucide-react';

export default function TurnosPage() {
  return (
    <div className="w-full bg-primary-light/5 min-h-screen pb-24">
      {/* Intro */}
      <section className="bg-primary-dark text-white pt-20 pb-16 text-center px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Reservá tu turno médico al instante</h1>
          <p className="text-lg text-primary-light leading-relaxed">
            Seleccioná especialidad, profesional y el horario que mejor se adapte a tu rutina. Todo desde un solo lugar.
          </p>
        </div>
      </section>

      {/* Booking Engine */}
      <section className="py-12 px-4 -mt-10 relative z-10">
        <BookingEngine />
      </section>

      {/* Aclaraciones */}
      <section className="py-12 px-4">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-primary-light/40 shadow-sm flex gap-4 items-start">
            <Info className="text-secondary-slate shrink-0" size={24} />
            <div>
              <h4 className="font-bold text-primary-dark mb-1">Aclaraciones Importantes</h4>
              <p className="text-sm text-secondary-slate leading-relaxed">
                Recordatorio: Las consultas de control requieren orden médica si asistís por obra social. Por favor, presentarse 10 minutos antes del horario asignado.
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-primary-light/40 shadow-sm flex flex-col md:flex-row gap-6 justify-between items-center">
            <div className="flex gap-4 items-start">
              <MessageCircle className="text-secondary-slate shrink-0" size={24} />
              <div>
                <h4 className="font-bold text-primary-dark mb-1">Canal de Soporte</h4>
                <p className="text-sm text-secondary-slate leading-relaxed">
                  ¿Tenés inconvenientes con el sistema online o tu obra social no aparece en la lista? Ponete en contacto con nuestro equipo de asistencia manual.
                </p>
              </div>
            </div>
            <a 
              href="https://wa.me/543813946229" 
              target="_blank" 
              rel="noopener noreferrer"
              className="shrink-0 bg-[#25D366] text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#20BA5A] transition-colors"
            >
              Asistencia por WhatsApp
            </a>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-primary-light/40 shadow-sm flex gap-4 items-start">
            <MapPin className="text-secondary-slate shrink-0" size={24} />
            <div>
              <h4 className="font-bold text-primary-dark mb-1">Ubicación del Consultorio</h4>
              <p className="text-sm text-secondary-slate leading-relaxed">
                Recordá que tu turno presencial será atendido en nuestra sede central en Monteagudo 686, San Miguel de Tucumán.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
