import { motion } from 'framer-motion';
import { Shirt, Watch } from 'lucide-react';

const fadeUp = (delay = 0) => ({
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay } },
});

const DressCode = () => (
  <section className="section-pad" style={{ background: 'var(--color-ink)' }}>
    <div className="max-w-3xl mx-auto">

      {/* Header */}
      <motion.div
        initial="hidden" whileInView="visible" viewport={{ once: true }}
        variants={fadeUp()}
        className="text-center mb-12"
      >
        <p className="eyebrow mb-4">Vestimenta</p>
        <h2 className="font-display italic font-light text-white mb-3"
            style={{ fontSize: 'clamp(2.2rem, 7vw, 3.5rem)' }}>
          Dress Code
        </h2>
        <div className="divider-gold mx-auto mb-6" />
        <p className="font-sans text-[13px] leading-relaxed max-w-md mx-auto"
           style={{ color: 'var(--color-muted)' }}>
          Queremos que te sientas increíble esa noche. Vas a encontrar la guía perfecta acá abajo.
        </p>
      </motion.div>

      {/* Cards de dress code */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">

        {/* Elegante */}
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeUp(0.1)}
          className="card p-7 flex flex-col gap-5 group cursor-default"
          style={{ borderColor: 'rgba(233,30,140,0.2)', background: 'var(--color-surface)' }}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                 style={{ background: 'rgba(233,30,140,0.1)', border: '1px solid rgba(233,30,140,0.25)' }}>
              <Shirt className="w-6 h-6" style={{ color: 'var(--color-accent)' }} />
            </div>
            <div>
              <p className="eyebrow" style={{ color: 'var(--color-accent)' }}>Opción A</p>
              <h3 className="font-display italic text-white text-2xl">Elegante</h3>
            </div>
          </div>
          <ul className="space-y-2">
            {['Vestido largo o midi', 'Traje formal', 'Tacos / Oxford shoes', 'Sin jeans'].map(item => (
              <li key={item} className="font-sans text-[13px] flex items-center gap-3"
                  style={{ color: 'var(--color-muted)' }}>
                <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: 'var(--color-accent)' }} />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Elegante Sport */}
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeUp(0.2)}
          className="card p-7 flex flex-col gap-5 group cursor-default"
          style={{ borderColor: 'rgba(201,168,76,0.2)', background: 'var(--color-surface)' }}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                 style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.25)' }}>
              <Watch className="w-6 h-6" style={{ color: 'var(--color-gold)' }} />
            </div>
            <div>
              <p className="eyebrow" style={{ color: 'var(--color-gold)' }}>Opción B</p>
              <h3 className="font-display italic text-white text-2xl">Elegante Sport</h3>
            </div>
          </div>
          <ul className="space-y-2">
            {['Pantalón + blazer', 'Vestido corto chic', 'Zapatillas de diseño', 'Sin ropa de entrenamiento'].map(item => (
              <li key={item} className="font-sans text-[13px] flex items-center gap-3"
                  style={{ color: 'var(--color-muted)' }}>
                <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: 'var(--color-gold)' }} />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Paleta de colores */}
      <motion.div
        initial="hidden" whileInView="visible" viewport={{ once: true }}
        variants={fadeUp(0.3)}
        className="card p-7 md:p-8"
      >
        <p className="font-sans text-[11px] uppercase tracking-[0.3em] mb-6 text-center"
           style={{ color: 'var(--color-muted)' }}>
          Paleta de colores sugerida
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          {[
            { color: '#f0e6f0', label: 'Lila pálido' },
            { color: '#e91e8c', label: 'Fucsia' },
            { color: '#c9a84c', label: 'Dorado' },
            { color: '#1a1a2e', label: 'Noche' },
            { color: '#ffffff', label: 'Blanco' },
          ].map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-xl shadow-lg"
                   style={{ background: s.color, border: '2px solid rgba(255,255,255,0.06)' }} />
              <span className="font-sans text-[9px] uppercase tracking-wider" style={{ color: 'var(--color-muted)' }}>
                {s.label}
              </span>
            </div>
          ))}
        </div>
        <p className="text-center font-sans text-[10px] mt-6 uppercase tracking-widest"
           style={{ color: 'rgba(233,30,140,0.6)' }}>
          ✦ &nbsp; El blanco está reservado para la quinceañera &nbsp; ✦
        </p>
      </motion.div>

    </div>
  </section>
);

export default DressCode;
