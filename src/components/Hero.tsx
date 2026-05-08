import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import CountdownTimer from './CountdownTimer';

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section ref={containerRef} className="relative w-full min-h-[110vh] flex flex-col items-center justify-center overflow-hidden bg-ink">
      
      {/* ── Background Cinematic ── */}
      <motion.div style={{ y, scale }} className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/1572878/pexels-photo-1572878.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Valentina XV"
          className="w-full h-full object-cover object-[50%_20%]"
        />
        {/* Overlay dramático para el look "Gourmet" */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/20 to-ink" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent opacity-80" />
        
        {/* Luces neón fucsia sutiles */}
        <div className="absolute top-[20%] right-[10%] w-[40vw] h-[40vw] rounded-full blur-[120px] opacity-20 pointer-events-none"
             style={{ background: 'var(--color-accent)' }} />
      </motion.div>

      {/* ── Content ── */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 w-full max-w-5xl mx-auto mt-20">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="mb-6"
        >
          <span className="eyebrow tracking-[0.6em] text-white/90">
            Estás invitado a la noche de
          </span>
        </motion.div>

        <div className="relative mb-8">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display italic font-light text-white leading-none"
            style={{ fontSize: 'clamp(5rem, 22vw, 14rem)', textShadow: '0 10px 60px rgba(0,0,0,0.5)' }}
          >
            Valentina
          </motion.h1>
          
          {/* Subtítulo flotante */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="absolute -bottom-4 -right-2 md:right-0 bg-accent text-white px-4 py-1 text-[10px] md:text-xs font-bold uppercase tracking-widest skew-x-[-12deg] shadow-lg"
          >
            MIS QUINCE
          </motion.div>
        </div>

        {/* Divider Gourmet */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 140 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="h-px bg-gradient-to-r from-transparent via-gold to-transparent mb-10"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="font-sans text-xs md:text-sm text-white/70 uppercase tracking-[0.4em] mb-16"
        >
          28 · JUN · 2025 · 20:00 HS
        </motion.p>

        {/* Countdown con Glassmorphism más fuerte */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="w-full max-w-lg"
        >
          <CountdownTimer />
        </motion.div>

      </div>

      {/* Ornamentos minimalistas de bordes */}
      <div className="absolute bottom-10 left-10 hidden md:block">
        <p className="vertical-text text-[9px] uppercase tracking-[0.5em] text-white/30 transform -rotate-180" style={{ writingMode: 'vertical-rl' }}>
          SALÓN LOS JARDINES · BUENOS AIRES
        </p>
      </div>
      
    </section>
  );
};

export default Hero;
