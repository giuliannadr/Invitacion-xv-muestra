import { useState } from 'react';
import { motion } from 'framer-motion';
import { Music2, Send, Check } from 'lucide-react';

const suggestions = [
  'La Ola - Chayanne',
  'Tusa - Karol G',
  'Quevedo: Bzrp Session 52',
  'Dile al Amor - Aventura',
];

const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const Playlist = () => {
  const [song, setSong]     = useState('');
  const [sent, setSent]     = useState(false);
  const [list, setList]     = useState(suggestions);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!song.trim()) return;
    setList(prev => [song.trim(), ...prev]);
    setSong('');
    setSent(true);
    setTimeout(() => setSent(false), 2500);
  };

  return (
    <section className="section-pad" style={{ background: 'var(--color-ink)' }}>
      <div className="max-w-xl mx-auto">

        {/* Header */}
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-10"
        >
          <p className="eyebrow mb-4">🎵 La Previa</p>
          <h2 className="font-display italic font-light text-white mb-3"
              style={{ fontSize: 'clamp(2rem, 7vw, 3.2rem)' }}>
            ¿Qué tema no puede faltar?
          </h2>
          <div className="divider-gold mx-auto mb-4" />
          <p className="font-sans text-[13px] leading-relaxed" style={{ color: 'var(--color-muted)' }}>
            Ese temazo que tenés que escuchar sí o sí en la tanda de baile.
            Mandá tu sugerencia y el DJ lo va a tener en cuenta 🎧
          </p>
        </motion.div>

        {/* Input de sugerencia */}
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeUp}
          className="card p-6 mb-6"
        >
          <form onSubmit={handleAdd} className="flex gap-3">
            <div className="flex-1 relative">
              <Music2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4"
                      style={{ color: 'var(--color-muted)' }} />
              <input
                type="text"
                value={song}
                onChange={e => setSong(e.target.value)}
                placeholder="Artista - Nombre del tema"
                className="input-editorial pl-11 pr-4"
              />
            </div>
            <button
              id="playlist-submit"
              type="submit"
              className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center transition-all duration-300"
              style={{
                background: sent
                  ? 'rgba(34, 197, 94, 0.2)'
                  : 'linear-gradient(135deg, var(--color-accent), #b5006e)',
                border: sent ? '1px solid rgba(34,197,94,0.4)' : 'none',
              }}
            >
              {sent
                ? <Check className="w-5 h-5" style={{ color: '#22c55e' }} />
                : <Send className="w-4 h-4 text-white" />
              }
            </button>
          </form>
        </motion.div>

        {/* Lista de sugerencias */}
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeUp}
          className="card p-5"
        >
          <p className="eyebrow mb-5 text-center">Ya se anotaron estos temas 🔥</p>
          <ul className="flex flex-col gap-2">
            {list.slice(0, 6).map((s, i) => (
              <motion.li
                key={`${s}-${i}`}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center gap-4 py-3 px-4 rounded-xl group transition-colors"
                style={{ background: 'rgba(255,255,255,0.025)' }}
              >
                <span className="font-display italic text-xl"
                      style={{ color: 'var(--color-accent)', minWidth: 28 }}>
                  {i + 1}
                </span>
                <span className="font-sans text-[13px] text-white">{s}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

      </div>
    </section>
  );
};

export default Playlist;
