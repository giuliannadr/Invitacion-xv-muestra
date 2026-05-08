import { motion } from 'framer-motion';
import { Sparkles, UtensilsCrossed, Music, Disc3 } from 'lucide-react';

const events = [
  {
    time: '20:00',
    icon: <Sparkles className="w-5 h-5" />,
    title: 'Recepción',
    desc: 'Bienvenida con cóctel de bienvenida, ambientación y fotos',
    accent: 'var(--color-accent)',
  },
  {
    time: '21:30',
    icon: <UtensilsCrossed className="w-5 h-5" />,
    title: 'Cena',
    desc: 'Menú de autor, brindis y torta de XV',
    accent: 'var(--color-gold)',
  },
  {
    time: '23:00',
    icon: <Music className="w-5 h-5" />,
    title: 'Show Sorpresa',
    desc: 'Vals + show artístico especial para Valentina',
    accent: '#b57bee',
  },
  {
    time: '00:00',
    icon: <Disc3 className="w-5 h-5" />,
    title: 'La Tanda',
    desc: '¡A bailar toda la noche! DJ en vivo hasta las 5 am',
    accent: 'var(--color-accent)',
  },
];

const fadeUp = (delay = 0) => ({
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, delay } },
});

const Timing = () => (
  <section className="section-pad" style={{ background: 'var(--color-surface)' }}>
    <div className="max-w-2xl mx-auto">

      {/* Header */}
      <motion.div
        initial="hidden" whileInView="visible" viewport={{ once: true }}
        variants={fadeUp()}
        className="text-center mb-14"
      >
        <p className="eyebrow mb-4">El Programa</p>
        <h2 className="font-display italic font-light text-white mb-3"
            style={{ fontSize: 'clamp(2.2rem, 7vw, 3.5rem)' }}>
          La noche, paso a paso
        </h2>
        <div className="divider-gold mx-auto" />
      </motion.div>

      {/* Timeline */}
      <div className="relative pl-8 md:pl-12">
        {/* Línea vertical */}
        <div className="absolute left-0 top-3 bottom-3 w-px"
             style={{ background: 'linear-gradient(to bottom, var(--color-accent), var(--color-gold), #b57bee, var(--color-accent))' }} />

        <div className="flex flex-col gap-0">
          {events.map((ev, i) => (
            <motion.div
              key={i}
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp(i * 0.1)}
              className={`relative flex gap-5 md:gap-7 ${i < events.length - 1 ? 'pb-10 md:pb-12' : ''}`}
            >
              {/* Nodo en la línea */}
              <div className="absolute -left-[calc(32px+1px)] md:-left-[calc(48px+1px)] top-0 flex flex-col items-center">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center flex-shrink-0"
                     style={{ background: 'var(--color-ink)', border: `2px solid ${ev.accent}`, color: ev.accent, boxShadow: `0 0 16px ${ev.accent}40` }}>
                  {ev.icon}
                </div>
              </div>

              {/* Card del evento */}
              <div className="flex-1 card p-5 md:p-6 hover:border-opacity-60 transition-all duration-300 group"
                   style={{ borderColor: `${ev.accent}18` }}>
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="font-display italic text-white font-light"
                      style={{ fontSize: 'clamp(1.2rem, 3.5vw, 1.6rem)' }}>
                    {ev.title}
                  </h3>
                  <span className="font-sans font-medium text-sm flex-shrink-0 mt-1 tabular-nums"
                        style={{ color: ev.accent }}>
                    {ev.time} hs
                  </span>
                </div>
                <p className="font-sans text-[13px] leading-relaxed"
                   style={{ color: 'var(--color-muted)' }}>
                  {ev.desc}
                </p>
                {/* Acento bottom */}
                <div className="mt-4 h-px w-0 group-hover:w-full transition-all duration-500 rounded"
                     style={{ background: `linear-gradient(90deg, ${ev.accent}, transparent)` }} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  </section>
);

export default Timing;
