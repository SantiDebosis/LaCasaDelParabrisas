import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react'; // Importamos iconos de lucide

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false); // Estado para el menú móvil

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Inicio', 'Nosotros', 'Servicios', 'Contacto'];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${
      isScrolled || isOpen ? 'bg-slate-950 py-4 shadow-xl border-b border-yellow-500/20' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <h1 className="text-white font-black text-xl md:text-2xl tracking-tighter italic leading-none">
          LA CASA DEL <span className="text-yellow-400 underline decoration-yellow-500 underline-offset-4">PARABRISAS</span>
        </h1>

        {/* --- Menú Desktop --- */}
        <div className="hidden md:flex space-x-8 text-white font-bold uppercase text-sm tracking-widest">
          {navLinks.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-yellow-400 transition-colors">
              {item}
            </a>
          ))}
        </div>

        {/* --- Botón Hamburguesa (Móvil) --- */}
        <button 
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* --- Menú Desplegable Móvil --- */}
      <div className={`md:hidden absolute w-full bg-slate-950 transition-all duration-300 ease-in-out border-b border-yellow-500/20 overflow-hidden ${
        isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="flex flex-col space-y-4 px-6 py-6">
          {navLinks.map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-white font-bold uppercase text-sm tracking-[0.2em] hover:text-yellow-400"
              onClick={() => setIsOpen(false)} // Cierra el menú al hacer click
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;