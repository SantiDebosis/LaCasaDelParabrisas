const About = () => (
  <section id="nosotros" className="py-24 bg-slate-900 scroll-reveal">
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row items-center gap-16">
        
        {/* Contenedor de Imagen Optimizado */}
        <div className="md:w-1/2 relative group">
          {/* Decoración amarilla dinámica */}
          <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-yellow-400 z-0 transition-all duration-500 group-hover:-top-2 group-hover:-left-2"></div>
          
          <div className="relative z-10 overflow-hidden rounded-sm shadow-2xl border border-slate-800">
            <img 
              // Si tu foto local LCDP.jpeg está en la carpeta public, la ruta correcta es "/LCDP.jpeg" (sin el /public)
              src="/public/LCDP.jpg" 
              alt="Taller Profesional La Casa del Parabrisa"
              className="w-full h-[400px] object-cover grayscale hover:grayscale-0 hover:scale-105 transition-all duration-700 ease-in-out"
            />
            {/* Overlay sutil amarillo al pasar el mouse */}
            <div className="absolute inset-0 bg-yellow-400/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          </div>

          <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-yellow-400 z-0 transition-all duration-500 group-hover:-bottom-2 group-hover:-right-2"></div>
        </div>
        
        <div className="md:w-1/2">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-1 w-12 bg-yellow-400"></div>
            <span className="text-yellow-400 font-bold uppercase tracking-[0.2em] text-sm">Trayectoria</span>
          </div>
          <h3 className="text-5xl font-black text-white mb-6 uppercase italic leading-tight">
            Desde San Nicolás <br /> 
            <span className="text-yellow-400">al servicio de tu auto</span>
          </h3>
          <p className="text-slate-400 leading-relaxed text-lg mb-6">
            En <strong>La Casa del Parabrisas</strong> entendemos que tu vehículo no es solo un medio de transporte, es tu herramienta diaria y tu seguridad. Con más de 30 años en el rubro, nos especializamos en la comercialización de autopartes originales y alternativas de alta calidad.
          </p>
          <p className="text-slate-400 leading-relaxed text-lg">
            Nuestro taller está equipado con tecnología de precisión para asegurar que cada foco, cada espejo y cada óptica quede instalada con estándares de fábrica.
          </p>
        </div>

      </div>
    </div>
  </section>
);

export default About;