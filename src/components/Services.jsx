import { Lightbulb, Wrench, Settings, Eye } from 'lucide-react';

const services = [
  { icon: <Lightbulb size={40} />, title: "Cambio de Focos", desc: "Instalación de iluminación LED y halógenas." },
  { icon: <Settings size={40} />, title: "Paragolpes", desc: "Reparación y recambio de piezas originales." },
  { icon: <Wrench size={40} />, title: "Espejos Retrovisores", desc: "Sistemas eléctricos y recambio de cristales." },
  { icon: <Eye size={40} />, title: "Ópticas", desc: "Pulido preventivo y restauración completa." }
];

const Services = () => (
  <section id="servicios" className="py-24 bg-slate-900 scroll-reveal">
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
        <div className="text-left">
          <h3 className="text-4xl font-black text-white uppercase italic leading-none">Nuestros <span className="text-yellow-400">Servicios</span></h3>
        </div>
        <div className="h-1 flex-grow bg-yellow-400/20 ml-8 hidden md:block mb-4"></div>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s, i) => (
          <div key={i} className="p-8 bg-slate-950 border-b-4 border-transparent hover:border-yellow-400 transition-all duration-300 group">
            <div className="text-yellow-400 mb-6 group-hover:scale-110 transition-transform">{s.icon}</div>
            <h4 className="text-xl font-bold mb-4 text-white uppercase">{s.title}</h4>
            <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;