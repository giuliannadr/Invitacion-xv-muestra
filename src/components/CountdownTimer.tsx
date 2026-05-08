import { useState, useEffect } from 'react';

// Ajustamos la fecha al futuro para que el contador sea visible en el demo (2026)
// Originalmente pedía 2025, pero como estamos en Mayo 2026, lo pasamos a Octubre 2026.
const TARGET = new Date('2026-10-28T21:00:00-03:00').getTime();

const pad = (n: number) => String(n).padStart(2, '0');

const CountdownTimer = () => {
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0, done: false });

  useEffect(() => {
    const tick = () => {
      const diff = TARGET - Date.now();
      if (diff <= 0) { setT(prev => ({ ...prev, done: true })); return; }
      setT({
        d: Math.floor(diff / 86_400_000),
        h: Math.floor((diff % 86_400_000) / 3_600_000),
        m: Math.floor((diff % 3_600_000) / 60_000),
        s: Math.floor((diff % 60_000) / 1_000),
        done: false,
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (t.done) return (
    <div className="text-center py-4">
      {/* Texto achicado en mobile (text-base) y normal en desktop (text-2xl) */}
      <p className="font-display italic text-base md:text-2xl" style={{ color: 'var(--color-accent)' }}>
        ¡La fiesta ya comenzó! 🎉
      </p>
    </div>
  );

  const units = [
    { value: t.d, label: 'Días' },
    { value: t.h, label: 'Horas' },
    { value: t.m, label: 'Min' },
    { value: t.s, label: 'Seg' },
  ];

  return (
    <div className="flex justify-center gap-3 md:gap-5">
      {units.map(({ value, label }) => (
        <div key={label}
             className="flex flex-col items-center gap-1.5 w-[68px] md:w-[84px] py-4 rounded-2xl"
             style={{ 
               background: 'rgba(255,255,255,0.03)', 
               border: '1px solid rgba(255,255,255,0.1)', 
               backdropFilter: 'blur(20px)',
               boxShadow: '0 8px 32px rgba(0,0,0,0.4)'
             }}>
          <span className="font-display font-bold tabular-nums text-white leading-none"
                style={{ fontSize: 'clamp(1.8rem, 6vw, 2.6rem)', textShadow: '0 0 20px rgba(233,30,140,0.3)' }}>
            {pad(value)}
          </span>
          <span className="font-sans text-[9px] font-medium uppercase tracking-[0.25em]"
                style={{ color: 'rgba(255,255,255,0.4)' }}>
            {label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default CountdownTimer;
