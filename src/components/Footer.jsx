import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 py-16 border-t border-slate-900">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 items-center">
          
          {/* Logo y Eslogan */}
          <div className="text-center md:text-left">
            <h2 className="text-white font-black text-2xl tracking-tighter italic">
              LA CASA DEL <span className="text-yellow-400">PARABRISAS</span>
            </h2>
            <p className="text-slate-500 text-sm mt-3 uppercase tracking-widest font-bold">
              Autopartes & Service
            </p>
          </div>

          {/* Navegación Rápida */}
          <div className="flex justify-center space-x-8 text-xs font-black uppercase tracking-widest text-slate-400">
            <a href="#inicio" className="hover:text-yellow-400 transition-colors">Inicio</a>
            <a href="#nosotros" className="hover:text-white transition-colors">Nosotros</a>
            <a href="#servicios" className="hover:text-white transition-colors">Servicios</a>
          </div>

          {/* Derechos y Legales */}
          <div className="text-center md:text-right">
            <p className="text-slate-600 text-xs">
              © {currentYear} TODOS LOS DERECHOS RESERVADOS.
            </p>
            <p className="text-slate-400 text-[10px] mt-1 font-bold uppercase tracking-tighter">
              Desarrollado en San Nicolás, Argentina.
            </p>
          </div>
        </div>
        
        {/* Franja Amarilla Final */}
        <div className="mt-12 h-1 w-full bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-30"></div>
      </div>
    </footer>
  );
};

export default Footer;