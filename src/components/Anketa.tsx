import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronDown } from 'lucide-react';

type Diet = 'ninguna' | 'celiaco' | 'vegetariano' | 'vegano' | 'otro';

const dietOptions: { value: Diet; label: string; emoji: string }[] = [
  { value: 'ninguna',    label: 'Sin restricciones',   emoji: '🍽️' },
  { value: 'celiaco',    label: 'Celíaco / Sin TACC',  emoji: '🌾' },
  { value: 'vegetariano',label: 'Vegetariano',          emoji: '🥗' },
  { value: 'vegano',     label: 'Vegano',               emoji: '🌱' },
  { value: 'otro',       label: 'Otro (especificar)',   emoji: '✏️' },
];

const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const Anketa = () => {
  const [attending, setAttending] = useState<'yes' | 'no' | null>(null);
  const [diet, setDiet]           = useState<Diet>('ninguna');
  const [guests, setGuests]       = useState(1);
  const [status, setStatus]       = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!attending) return;
    setStatus('loading');
    setTimeout(() => setStatus('success'), 1800);
  };

  return (
    <section className="section-pad" style={{ background: 'var(--color-surface)' }}>
      <div className="max-w-xl mx-auto">

        {/* Header */}
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-10"
        >
          <p className="eyebrow mb-4">R.S.V.P.</p>
          <h2 className="font-display italic font-light text-white mb-3"
              style={{ fontSize: 'clamp(2.2rem, 7vw, 3.5rem)' }}>
            Confirmá tu asistencia
          </h2>
          <div className="divider-gold mx-auto mb-4" />
          <p className="font-sans text-[13px] leading-relaxed" style={{ color: 'var(--color-muted)' }}>
            Necesitamos saberlo antes del <strong className="text-white">14 de junio</strong>.<br />
            Tu respuesta nos ayuda a organizar todo para que salga perfecto.
          </p>
        </motion.div>

        {/* Card formulario */}
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeUp}
          className="card p-7 md:p-9 glow-accent"
        >
          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10 flex flex-col items-center gap-4"
              >
                <CheckCircle2 className="w-14 h-14" style={{ color: 'var(--color-accent)' }} />
                <p className="font-display italic text-3xl text-white">¡Nos vemos ahí!</p>
                <p className="font-sans text-[13px]" style={{ color: 'var(--color-muted)' }}>
                  Recibimos tu confirmación. ¡Faltan tan poco! 🎉
                </p>
                <button
                  onClick={() => { setStatus('idle'); setAttending(null); }}
                  className="btn-outline mt-2 text-[11px]"
                >
                  Editar respuesta
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-6"
              >
                {/* Nombre */}
                <div>
                  <label className="field-label" htmlFor="rsvp-name">Nombre y Apellido</label>
                  <input
                    id="rsvp-name"
                    type="text"
                    required
                    placeholder="Tu nombre completo"
                    className="input-editorial"
                  />
                </div>

                {/* ¿Asistís? */}
                <div>
                  <label className="field-label">¿Podés venir?</label>
                  <div className="flex gap-3">
                    {[{ val: 'yes' as const, label: '✓ Sí, voy' }, { val: 'no' as const, label: '✗ No puedo' }].map(({ val, label }) => {
                      const active = attending === val;
                      return (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setAttending(val)}
                          className="flex-1 py-3.5 rounded-xl font-sans font-medium text-[12px] tracking-[0.1em] uppercase transition-all duration-300"
                          style={{
                            background: active
                              ? (val === 'yes' ? 'linear-gradient(135deg, var(--color-accent), #b5006e)' : 'var(--color-card)')
                              : 'var(--color-card)',
                            border: `1px solid ${active ? (val === 'yes' ? 'var(--color-accent)' : 'rgba(240,236,255,0.15)') : 'var(--color-border)'}`,
                            color: active ? 'white' : 'var(--color-muted)',
                            boxShadow: active && val === 'yes' ? '0 6px 24px rgba(233,30,140,0.3)' : 'none',
                          }}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {attending === 'yes' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="flex flex-col gap-6 overflow-hidden"
                  >
                    {/* N° de personas */}
                    <div>
                      <label className="field-label" htmlFor="rsvp-guests">
                        ¿Cuántas personas en total? (incluíte)
                      </label>
                      <div className="flex items-center gap-4">
                        <button type="button" onClick={() => setGuests(g => Math.max(1, g - 1))}
                                className="w-11 h-11 rounded-full flex items-center justify-center text-xl transition-colors"
                                style={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', color: 'var(--color-accent)' }}>
                          −
                        </button>
                        <span id="rsvp-guests" className="font-display italic text-3xl text-white w-8 text-center">
                          {guests}
                        </span>
                        <button type="button" onClick={() => setGuests(g => Math.min(10, g + 1))}
                                className="w-11 h-11 rounded-full flex items-center justify-center text-xl transition-colors"
                                style={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', color: 'var(--color-accent)' }}>
                          +
                        </button>
                      </div>
                    </div>

                    {/* Restricciones alimentarias */}
                    <div>
                      <label className="field-label" htmlFor="rsvp-diet">Restricción alimentaria</label>
                      <div className="relative">
                        <select
                          id="rsvp-diet"
                          value={diet}
                          onChange={e => setDiet(e.target.value as Diet)}
                          className="input-editorial appearance-none pr-10 cursor-pointer"
                        >
                          {dietOptions.map(o => (
                            <option key={o.value} value={o.value} style={{ background: '#0e0e1a' }}>
                              {o.emoji} {o.label}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
                                     style={{ color: 'var(--color-muted)' }} />
                      </div>
                    </div>

                    {/* Campo extra si es "otro" */}
                    {diet === 'otro' && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <label className="field-label" htmlFor="rsvp-diet-detail">Especificá tu restricción</label>
                        <input
                          id="rsvp-diet-detail"
                          type="text"
                          placeholder="Ej: alergia al maní, sin lactosa..."
                          className="input-editorial"
                        />
                      </motion.div>
                    )}
                  </motion.div>
                )}

                {/* Mensaje opcional */}
                <div>
                  <label className="field-label" htmlFor="rsvp-msg">Un mensajito para Valentina (opcional)</label>
                  <textarea
                    id="rsvp-msg"
                    rows={3}
                    placeholder="¡Tus mejores deseos! 💜"
                    className="input-editorial resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  id="rsvp-submit"
                  type="submit"
                  disabled={!attending || status === 'loading'}
                  className="btn-primary w-full justify-center py-4 text-[12px] disabled:opacity-30 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
                >
                  {status === 'loading' ? 'Enviando...' : 'Confirmar Asistencia →'}
                </button>

                <p className="text-center font-sans text-[10px]" style={{ color: 'var(--color-muted)' }}>
                  Respondé antes del 14 de junio · Te va a llegar un recordatorio
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Anketa;
