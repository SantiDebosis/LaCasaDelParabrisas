import { MessageCircle } from 'lucide-react';
import ImageTall from '../assets/imghero.avif'

const Hero = () => (
  <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden bg-slate-950">
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-900/40 z-10" />
      <img
        src={ImageTall}
        alt="Auto Moderno Dark"
        className="w-full h-full object-cover opacity-60"
      />
    </div>

    <div className="relative z-20 text-left w-full container mx-auto px-6">
      <div className="max-w-3xl">
        <span className="text-yellow-400 font-bold tracking-[0.2em] md:tracking-[0.3em] uppercase mb-4 block text-sm md:text-base">
          Servicio Especializado
        </span>
        
        {/* AJUSTE AQUÍ: Tamaños de fuente más fluidos */}
        <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 uppercase italic leading-[0.9] md:leading-none">
          Mantenimiento <br/> 
          <span className="text-yellow-400 text-outline">Premium</span>
        </h2>

        {/* AJUSTE AQUÍ: Margen inferior y tamaño de texto adaptado */}
        <p className="text-base md:text-xl mb-8 md:mb-10 max-w-xl text-slate-300 border-l-4 border-yellow-500 pl-4 md:pl-6">
          Venta de autopartes y soluciones integrales para tu vehículo con la precisión que buscás.
        </p>

        <a href="https://wa.me/543364696217" 
           className="bg-yellow-400 hover:bg-yellow-500 text-slate-950 px-8 md:px-10 py-3 md:py-4 rounded-md font-black transition-all hover:-translate-y-1 inline-flex items-center gap-2 uppercase tracking-tighter text-sm md:text-base">
          <MessageCircle size={22} strokeWidth={3} /> Pedir Turno
        </a>
      </div>
    </div>
  </section>
);

export default Hero;