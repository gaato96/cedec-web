import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, MessageCircle } from 'lucide-react';

const InstagramIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const FacebookIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white pt-16 pb-8 border-t border-primary-light/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="text-2xl font-bold mb-4">CEDEC<span className="text-primary-light">.</span></h3>
            <p className="text-primary-light text-sm mb-6 max-w-xs">
              Centro de Dermatología y Cosmiatría Médica. Tu piel en manos de especialistas en San Miguel de Tucumán.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com/cedec_" target="_blank" rel="noopener noreferrer" className="text-primary-light hover:text-white transition-colors">
                <InstagramIcon size={20} />
              </a>
              <a href="https://facebook.com/cedec.tucuman" target="_blank" rel="noopener noreferrer" className="text-primary-light hover:text-white transition-colors">
                <FacebookIcon size={20} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Navegación</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-sm text-primary-light hover:text-white transition-colors">Inicio</Link></li>
              <li><Link href="/tratamientos" className="text-sm text-primary-light hover:text-white transition-colors">Tratamientos</Link></li>
              <li><Link href="/staff" className="text-sm text-primary-light hover:text-white transition-colors">Cuerpo Médico</Link></li>
              <li><Link href="/turnos" className="text-sm text-primary-light hover:text-white transition-colors">Agendar Turno</Link></li>
              <li><Link href="/contacto" className="text-sm text-primary-light hover:text-white transition-colors">Contacto</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-2">
            <h4 className="text-lg font-semibold mb-4 text-white">Contacto y Ubicación</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary-light mt-1 flex-shrink-0" size={18} />
                <div>
                  <p className="text-sm text-primary-light">Monteagudo 686</p>
                  <p className="text-sm text-primary-light">San Miguel de Tucumán, Tucumán</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary-light flex-shrink-0" size={18} />
                <p className="text-sm text-primary-light">381 4306062 | 381 4833573</p>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="text-primary-light flex-shrink-0" size={18} />
                <p className="text-sm text-primary-light">WhatsApp Urgencias: 381 3946229</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-primary-light">
            &copy; {new Date().getFullYear()} CEDEC Centro Médico. Todos los derechos reservados.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="text-xs text-primary-light hover:text-white transition-colors">Política de Privacidad</Link>
            <Link href="#" className="text-xs text-primary-light hover:text-white transition-colors">Términos de Servicio</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
