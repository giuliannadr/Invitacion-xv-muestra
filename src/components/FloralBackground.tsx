// Ornamentos florales SVG decorativos para secciones oscuras
const FloralBackground = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ opacity: 0.18 }}>
    {/* Flor grande inferior derecha */}
    <svg
      className="absolute -bottom-16 -right-16 w-80 h-80 md:w-[460px] md:h-[460px]"
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Pétalos */}
      <path d="M100 150 C 120 100, 180 80, 190 30 C 150 40, 110 80, 100 120 C 90 80, 50 40, 10 30 C 20 80, 80 100, 100 150 Z"
            stroke="#c8a96e" strokeWidth="0.6" />
      <path d="M100 150 C 115 115, 160 105, 175 70 C 140 88, 112 125, 100 138 C 88 125, 60 88, 25 70 C 40 105, 85 115, 100 150 Z"
            stroke="white" strokeWidth="0.3" />
      {/* Tallo */}
      <path d="M100 200 Q 100 172 100 150" stroke="#c8a96e" strokeWidth="0.6" />
      {/* Hojitas */}
      <path d="M100 172 Q 128 178 148 160 Q 118 162 100 172" stroke="white" strokeWidth="0.3" />
      <path d="M100 172 Q 72 178 52 160 Q 82 162 100 172"  stroke="white" strokeWidth="0.3" />
      {/* Rosa de 8 pétalos pequeña */}
      <circle cx="100" cy="145" r="4" stroke="#c8a96e" strokeWidth="0.4" />
      <path d="M100 141 C102 143 102 147 100 149 C98 147 98 143 100 141" stroke="white" strokeWidth="0.3" />
      <path d="M104 145 C102 147 98 147 96 145 C98 143 102 143 104 145" stroke="white" strokeWidth="0.3" />
    </svg>

    {/* Flor pequeña superior izquierda (girada) */}
    <svg
      className="absolute -top-10 -left-10 w-56 h-56 md:w-[310px] md:h-[310px] rotate-180"
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M100 150 C 120 100, 180 80, 190 30 C 150 40, 110 80, 100 120 C 90 80, 50 40, 10 30 C 20 80, 80 100, 100 150 Z"
            stroke="#c8a96e" strokeWidth="0.6" />
      <path d="M100 200 Q 100 172 100 150" stroke="white" strokeWidth="0.5" />
    </svg>

    {/* Estrellitas decorativas */}
    {[
      { cx: '30%', cy: '60%', r: 1 },
      { cx: '70%', cy: '20%', r: 0.7 },
      { cx: '85%', cy: '55%', r: 0.9 },
      { cx: '15%', cy: '80%', r: 0.6 },
    ].map((s, i) => (
      <svg key={i} className="absolute" style={{ left: s.cx, top: s.cy, width: 12, height: 12 }}
           viewBox="0 0 10 10" fill="none">
        <circle cx="5" cy="5" r={s.r} fill="#c8a96e" />
      </svg>
    ))}
  </div>
);

export default FloralBackground;
