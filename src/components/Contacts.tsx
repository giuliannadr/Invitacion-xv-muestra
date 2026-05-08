import { motion } from 'framer-motion';
import { Heart, MessageCircle, Phone } from 'lucide-react';

const fadeUp = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const Contacts = () => (
  <section className="section-pad pb-12" style={{ background: 'var(--color-ink)' }}>
    <div className="max-w-xl mx-auto">

      {/* Firma final */}
      <motion.div
        initial="hidden" whileInView="visible" viewport={{ once: true }}
        variants={fadeUp}
        className="text-center mb-14"
      >
        <div className="divider-gold mx-auto mb-8" />
        <p className="font-sans text-[10px] uppercase tracking-[0.5em] mb-4"
           style={{ color: 'var(--color-muted)' }}>
          Con todo mi amor
        </p>
        <h2 className="font-display italic font-light text-white"
            style={{ fontSize: 'clamp(3.5rem, 12vw, 6.5rem)', textShadow: '0 4px 30px rgba(233,30,140,0.2)' }}>
          Valentina
        </h2>
        <p className="font-sans text-[11px] uppercase tracking-[0.5em] mt-2"
           style={{ color: 'var(--color-accent)', opacity: 0.8 }}>
          XV Años · 28 · 10 · 2026
        </p>
      </motion.div>

      {/* Cards de contacto padres - Diseño más limpio */}
      <motion.div
        initial="hidden" whileInView="visible" viewport={{ once: true }}
        variants={fadeUp}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12"
      >
        {[
          { role: 'Mamá', name: 'Claudia García', phone: '+54 11 1234-5678', emoji: '💜' },
          { role: 'Papá', name: 'Roberto Gómez',  phone: '+54 11 8765-4321', emoji: '🤍' },
        ].map((c, i) => (
          <div key={i} className="card p-7 text-center flex flex-col items-center gap-4 bg-[#0d0d18] border-white/5">
            <span className="text-3xl filter grayscale contrast-125 mb-1">{c.emoji}</span>
            <div>
              <p className="eyebrow text-[9px] mb-1">{c.role}</p>
              <p className="font-sans font-medium text-white text-[15px] tracking-wide mb-1">{c.name}</p>
              {/* Fuente cambiada a Sans para mayor legibilidad y look técnico/moderno */}
              <p className="font-sans text-xl font-light tracking-[0.1em]" style={{ color: 'var(--color-accent)' }}>
                {c.phone}
              </p>
            </div>
            
            <div className="flex gap-2 w-full mt-2">
              <a
                href={`https://wa.me/${c.phone.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 btn-outline py-3 px-4 flex items-center justify-center gap-2 text-[10px]"
                style={{ borderRadius: '12px' }}
              >
                <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
              </a>
              <a
                href={`tel:${c.phone.replace(/\D/g, '')}`}
                className="w-12 h-12 flex items-center justify-center rounded-xl transition-all duration-300 hover:bg-white/10"
                style={{ border: '1px solid rgba(255,255,255,0.1)' }}
              >
                <Phone className="w-4 h-4" style={{ color: 'var(--color-muted)' }} />
              </a>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Footer mínimo */}
      <motion.div
        initial="hidden" whileInView="visible" viewport={{ once: true }}
        variants={fadeUp}
        className="flex flex-col items-center gap-5 pt-10"
        style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
      >
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.3em] transition-all hover:text-accent"
          style={{ color: 'var(--color-muted)' }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
          @valentina_xv
        </a>
        <p className="font-sans text-[9px] flex items-center gap-2 uppercase tracking-widest" style={{ color: 'rgba(110,110,136,0.4)' }}>
          Diseñado para una noche mágica <Heart className="w-3 h-3 inline" style={{ color: 'var(--color-accent)' }} /> 2025
        </p>
      </motion.div>

    </div>
  </section>
);

export default Contacts;
