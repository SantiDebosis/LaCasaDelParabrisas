import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${
      isScrolled ? 'bg-slate-950 py-4 shadow-xl border-b border-yellow-500/20' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <h1 className="text-white font-black text-2xl tracking-tighter italic">
          LA CASA DEL <span className="text-yellow-400 underline decoration-yellow-500 underline-offset-4">PARABRISAS</span>
        </h1>
        <div className="hidden md:flex space-x-8 text-white font-bold uppercase text-sm tracking-widest">
          {['Inicio', 'Nosotros', 'Servicios', 'Contacto'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-yellow-400 transition-colors">
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;