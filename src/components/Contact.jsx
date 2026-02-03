import { Clock, Instagram, MessageCircle, MapPin } from 'lucide-react';

const Contact = () => (
  <section id="contacto" className="py-24 bg-slate-950 text-white scroll-reveal">
    <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16">
      <div className="bg-slate-900 p-10 border-l-8 border-yellow-400">
        <h3 className="text-4xl font-black mb-8 uppercase italic">Horarios</h3>
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <Clock className="text-yellow-400 mt-1" />
            <div>
              <p className="text-yellow-400 font-bold uppercase text-xs tracking-widest">Lunes a Viernes</p>
              <p className="text-2xl font-black">08:30 - 19:00</p>
              <p className="text-yellow-400 font-bold uppercase text-xs tracking-widest mt-4">Sábados</p>
              <p className="text-2xl font-black">08:30 - 13:00</p>
            </div>
          </div>
          <div className="flex items-center gap-4 pt-6 border-t border-slate-800">
            <MapPin className="text-yellow-400" />
            <p className="text-slate-400 font-bold italic">AV.Savio 751, San Nicolás, Buenos Aires</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-center gap-6">
        <h4 className="text-2xl font-bold uppercase italic tracking-tighter text-yellow-400">Canales de Venta</h4>
        <a href="https://wa.me/543364696217" className="flex items-center justify-between bg-yellow-400 hover:bg-yellow-500 text-slate-950 p-6 rounded-sm transition-all font-black uppercase italic group">
          <div className="flex items-center gap-4"><MessageCircle /> Consultar por WhatsApp</div>
          <div className="group-hover:translate-x-2 transition-transform">→</div>
        </a>
        <a href="https://www.instagram.com/lacasadelparabrisassn/" className="flex items-center justify-between border-2 border-white hover:border-yellow-400 hover:text-yellow-400 p-6 rounded-sm transition-all font-black uppercase italic group">
          <div className="flex items-center gap-4"><Instagram /> Instagram Oficial</div>
          <div className="group-hover:translate-x-2 transition-transform">→</div>
        </a>
      </div>
    </div>
  </section>
);

export default Contact;