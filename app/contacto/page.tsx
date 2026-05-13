import React from 'react';
import { MapPin, Phone, MessageCircle, Clock } from 'lucide-react';

const InstagramIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const FacebookIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

export default function ContactoPage() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-primary-dark text-white pt-20 pb-24 text-center px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Contacto y Ubicación</h1>
          <p className="text-lg text-primary-light leading-relaxed">
            Estamos a tu disposición para consultas y derivaciones médicas.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Información de Contacto */}
            <div>
              <h2 className="text-3xl font-bold text-primary-dark mb-10">Comunicate con nosotros</h2>
              
              <div className="space-y-8">
                <div className="flex gap-5 items-start">
                  <div className="bg-primary-light/20 p-4 rounded-2xl text-secondary-slate">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl text-primary-dark mb-1">Ubicación Central</h4>
                    <p className="text-secondary-slate text-lg">Monteagudo 686</p>
                    <p className="text-secondary-slate">San Miguel de Tucumán, Tucumán.</p>
                  </div>
                </div>

                <div className="flex gap-5 items-start">
                  <div className="bg-primary-light/20 p-4 rounded-2xl text-secondary-slate">
                    <Phone size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl text-primary-dark mb-1">Teléfonos</h4>
                    <p className="text-secondary-slate text-lg">381 4306062</p>
                    <p className="text-secondary-slate text-lg">381 4833573</p>
                  </div>
                </div>

                <div className="flex gap-5 items-start">
                  <div className="bg-emerald-50 p-4 rounded-2xl text-emerald-600">
                    <MessageCircle size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl text-primary-dark mb-1">WhatsApp Institucional</h4>
                    <p className="text-secondary-slate text-lg mb-2">381 3946229</p>
                    <a href="https://wa.me/543813946229" className="text-sm font-semibold text-emerald-600 hover:text-emerald-700">Enviar mensaje ahora &rarr;</a>
                  </div>
                </div>

                <div className="flex gap-5 items-start">
                  <div className="bg-primary-light/20 p-4 rounded-2xl text-secondary-slate">
                    <Clock size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl text-primary-dark mb-1">Horarios de Atención</h4>
                    <p className="text-secondary-slate">Lunes a Viernes de 9:00 a 20:00 hs.</p>
                    <p className="text-secondary-slate">Sábados de 9:00 a 13:00 hs.</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-primary-light/40">
                <h4 className="font-bold text-primary-dark mb-4">Comunidad CEDEC</h4>
                <div className="flex gap-4">
                  <a href="https://instagram.com/cedec_" className="flex items-center gap-2 bg-primary-light/10 hover:bg-primary-light/20 text-primary-dark px-6 py-3 rounded-xl transition-colors font-medium">
                    <InstagramIcon size={20} /> Instagram
                  </a>
                  <a href="https://facebook.com/cedec.tucuman" className="flex items-center gap-2 bg-primary-light/10 hover:bg-primary-light/20 text-primary-dark px-6 py-3 rounded-xl transition-colors font-medium">
                    <FacebookIcon size={20} /> Facebook
                  </a>
                </div>
              </div>
            </div>

            {/* Formulario y Mapa */}
            <div className="space-y-10">
              {/* Formulario */}
              <div className="bg-white p-8 rounded-3xl border border-primary-light/50 shadow-lg shadow-primary-dark/5">
                <h3 className="text-2xl font-bold text-primary-dark mb-6">Envianos tu consulta</h3>
                <form className="space-y-4">
                  <div>
                    <label className="text-sm font-bold text-primary-dark block mb-1">Nombre Completo</label>
                    <input type="text" className="w-full border border-primary-light rounded-xl px-4 py-3 focus:outline-none focus:border-secondary-slate focus:ring-1 focus:ring-secondary-slate transition-all" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-bold text-primary-dark block mb-1">Email</label>
                      <input type="email" className="w-full border border-primary-light rounded-xl px-4 py-3 focus:outline-none focus:border-secondary-slate focus:ring-1 focus:ring-secondary-slate transition-all" />
                    </div>
                    <div>
                      <label className="text-sm font-bold text-primary-dark block mb-1">Teléfono</label>
                      <input type="tel" className="w-full border border-primary-light rounded-xl px-4 py-3 focus:outline-none focus:border-secondary-slate focus:ring-1 focus:ring-secondary-slate transition-all" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-bold text-primary-dark block mb-1">Mensaje</label>
                    <textarea rows={4} className="w-full border border-primary-light rounded-xl px-4 py-3 focus:outline-none focus:border-secondary-slate focus:ring-1 focus:ring-secondary-slate transition-all"></textarea>
                  </div>
                  <button type="button" className="w-full bg-primary-dark text-white font-bold py-4 rounded-xl hover:bg-primary-dark/90 transition-colors">
                    Enviar Mensaje
                  </button>
                </form>
              </div>

              {/* Mapa embebido */}
              <div className="w-full h-[300px] rounded-3xl overflow-hidden shadow-sm border border-primary-light/30 bg-primary-light/10">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3560.22238473634!2d-65.20697992452261!3d-26.832863976694856!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94225d7e8abddb75%3A0xe0677446fa74f0b7!2sCEDEC%20Centro%20de%20Dermatolog%C3%ADa%20y%20Cosmiatr%C3%ADa%20M%C3%A9dica!5e0!3m2!1ses-419!2sar!4v1700000000000!5m2!1ses-419!2sar" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación CEDEC"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
