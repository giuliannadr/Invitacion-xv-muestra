import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import FloralBackground from './FloralBackground';

const WelcomeDark = () => (
  <section className="slate-section py-20 md:py-32 px-4 w-full">
    <FloralBackground />
    <div className="relative z-20 max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-center gap-12 md:gap-16">

      {/* ── Imagen doble (solo desktop) ── */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="flex-1 w-full max-w-sm relative hidden md:block"
      >
        <div className="aspect-[3/4] w-3/4 overflow-hidden ml-auto"
          style={{ border: '8px solid rgba(200,169,110,0.2)', boxShadow: '0 30px 60px rgba(0,0,0,0.4)' }}>
          <img
            src="https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=600"
            className="w-full h-full object-cover filter grayscale contrast-110 opacity-80"
            alt="Flores decorativas"
          />
        </div>
        <div className="aspect-square w-1/2 absolute -bottom-10 -left-10 overflow-hidden p-2"
          style={{ background: 'rgba(200,169,110,0.1)', border: '4px solid rgba(200,169,110,0.25)' }}>
          <img
            src="https://images.pexels.com/photos/1616113/pexels-photo-1616113.jpeg?auto=compress&cs=tinysrgb&w=400"
            className="w-full h-full object-cover filter grayscale"
            alt="Detalle vestido"
          />
        </div>
      </motion.div>

      {/* ── Bloque de texto ── */}
      <div className="flex-1 text-center md:text-left flex flex-col items-center md:items-start w-full">

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[9px] md:text-[11px] uppercase tracking-[0.5em] font-medium mb-5 flex items-center gap-4"
          style={{ color: 'var(--color-gold)' }}
        >
          <span className="hidden md:inline-block w-8 h-px" style={{ background: 'var(--color-gold)' }} />
          ¡Queridos familiares y amigos!
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="script-title-white mb-4 text-left"
          style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)' }}
        >
          Con todo mi amor<br />los invito a compartir
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[10px] md:text-xs uppercase tracking-wider leading-relaxed mb-12 max-w-[280px] md:max-w-md"
          style={{ color: 'rgba(255,255,255,0.65)' }}
        >
          El día que tanto soñé finalmente llegó. Con inmensa alegría los invito a celebrar
          el comienzo de esta nueva etapa de mi vida. Su presencia hará este momento
          aún más mágico e inolvidable.
        </motion.p>

        {/* ── Card fecha y lugar ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full max-w-sm p-8 md:p-10 backdrop-blur-sm"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(200,169,110,0.25)' }}
        >
          <div className="flex items-center gap-4 mb-6">
            <Calendar className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--color-gold)', opacity: 0.8 }} />
            <div>
              <p className="font-display italic text-3xl text-white">28 de Junio</p>
              <p className="text-[8px] uppercase tracking-widest mt-0.5" style={{ color: 'rgba(200,169,110,0.7)' }}>
                Sábado · 2025 · 20:00 hs
              </p>
            </div>
          </div>

          <div className="w-full h-px mb-6" style={{ background: 'rgba(200,169,110,0.2)' }} />

          <div className="flex items-center gap-4 mb-10">
            <MapPin className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--color-gold)', opacity: 0.8 }} />
            <div>
              <p className="font-display italic text-2xl text-white">Salón Los Jardines</p>
              <p className="text-[8px] uppercase tracking-widest mt-0.5" style={{ color: 'rgba(200,169,110,0.7)' }}>
                Av. Libertador 1450, Buenos Aires
              </p>
            </div>
          </div>

          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline w-full text-[10px] block text-center"
            style={{ borderColor: 'rgba(200,169,110,0.5)', color: 'rgba(200,169,110,0.9)' }}
          >
            Ver Ubicación
          </a>
        </motion.div>
      </div>

    </div>
  </section>
);

export default WelcomeDark;
