"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: '/', label: 'Inicio' },
    { href: '/tratamientos', label: 'Tratamientos' },
    { href: '/staff', label: 'Cuerpo Médico' },
    { href: '/contacto', label: 'Contacto' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-primary-light/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo_cedec.jpg" alt="CEDEC Logo" width={140} height={50} className="object-contain h-12 w-auto" priority />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className="text-sm font-medium text-secondary-slate hover:text-primary-dark transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link 
              href="/turnos"
              className="bg-primary-dark text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-primary-dark/90 transition-colors shadow-sm"
            >
              Agendar Turno
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-primary-dark p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-primary-light/30 overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {links.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-base font-medium text-secondary-slate hover:text-primary-dark transition-colors block py-2"
                >
                  {link.label}
                </Link>
              ))}
              <Link 
                href="/turnos"
                onClick={() => setIsOpen(false)}
                className="bg-primary-dark text-white px-5 py-3 rounded-xl text-center font-medium mt-2 block"
              >
                Agendar Turno
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
